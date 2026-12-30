import puppeteer from "puppeteer-core";
import { mkdir } from "node:fs/promises";

const browser = await puppeteer.launch({executablePath:"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",headless:true,args:["--no-sandbox","--disable-gpu"]});
const baseUrl=process.env.COSMIAN_QA_URL || "http://localhost:3000";
await mkdir("qa",{recursive:true});
const results=[];
for(const [name,width,height] of [["reference",1672,941],["desktop",1440,900],["laptop",1280,800],["tablet-landscape",1024,768],["tablet",768,1024],["mobile",390,844],["small-mobile",360,780]]){
  const page=await browser.newPage();
  await page.setViewport({width,height,deviceScaleFactor:1});
  const errors=[];
  page.on("pageerror",e=>errors.push(e.message));
  page.on("console",m=>{if(m.type()==="error")errors.push(m.text())});
  page.on("requestfailed",r=>errors.push(`${r.url()}: ${r.failure()?.errorText}`));
  page.on("response",r=>{if(r.status()>=400)errors.push(`${r.status()} ${r.url()}`)});
  await page.goto(`${baseUrl}/`,{waitUntil:"networkidle2"});
  await page.evaluate(async()=>{document.documentElement.style.scrollBehavior="auto";for(let y=0;y<document.body.scrollHeight;y+=650){window.scrollTo(0,y);await new Promise(resolve=>setTimeout(resolve,40));}window.scrollTo({top:0,behavior:"instant"})});
  await page.evaluate(async()=>{for(const img of document.querySelectorAll('img[loading="lazy"]')){img.scrollIntoView({block:"center"});await new Promise(resolve=>setTimeout(resolve,100));await Promise.race([img.decode().catch(()=>{}),new Promise(resolve=>setTimeout(resolve,1500))]);}window.scrollTo({top:0,behavior:"instant"})});
  await new Promise(resolve=>setTimeout(resolve,450));
  await page.screenshot({path:`qa/${name}-hero.png`});
  if(["desktop","tablet","mobile"].includes(name))await page.screenshot({path:`qa/${name}-full.png`,fullPage:true});
  const metrics=await page.evaluate(()=>({scrollWidth:document.documentElement.scrollWidth,innerWidth:window.innerWidth,sections:document.querySelectorAll("main section").length,brokenImages:[...document.images].filter(x=>!x.complete||x.naturalWidth===0).map(x=>x.src),deadLinks:[...document.querySelectorAll("a")].filter(x=>!x.getAttribute("href")||x.getAttribute("href")==="#").length}));
  if(name==="desktop"){
    await page.click(".service-tabs button:nth-child(3)");
    metrics.serviceSelection=await page.$eval("#service-panel h3",x=>x.textContent);
    await page.click(".faq-item:nth-child(2) button");
    metrics.faqOpen=await page.$eval(".faq-item:nth-child(2) button",x=>x.getAttribute("aria-expanded"));
    await page.hover('.nav-item:nth-child(2)');
    metrics.servicesMenuColumns=await page.$$eval('.mega-columns>div',x=>x.length);
    await page.hover('.nav-item:nth-child(3)');
    metrics.solutionsMenuLinks=await page.$$eval('.mega-list a',x=>x.length);
    await page.hover('.nav-item:nth-child(4)');
    metrics.industriesMenuLinks=await page.$$eval('.mega-list a',x=>x.length);
    await page.keyboard.press('Escape');
    metrics.menuClosed=await page.$eval('.site-header',x=>!x.querySelector('.mega-menu'));
  }
  if(name==="mobile"){
    await page.click(".mobile-toggle");
    metrics.mobileMenuOpen=await page.$eval(".mobile-toggle",x=>x.getAttribute("aria-expanded"));
    await new Promise(resolve=>setTimeout(resolve,350));
    await page.click(".mobile-nav-row button");
    metrics.mobileSubmenuVisible=await page.$$eval(".mobile-subnav a",x=>x.length);
  }
  results.push({name,...metrics,errors});
  await page.close();
}
const formPage=await browser.newPage();
await formPage.goto(`${baseUrl}/contact`,{waitUntil:"networkidle2"});
await formPage.type('[name="name"]',"Example User");
await formPage.type('[name="email"]',"example@company.test");
await formPage.type('[name="phone"]',"1234567890");
await formPage.type('[name="company"]',"Example Company");
await formPage.select('[name="service"]',"AI & Automation");
await formPage.type('textarea[name="description"]',"A project inquiry for test validation.");
await formPage.click('button[type="submit"]');
await new Promise(resolve=>setTimeout(resolve,800));
results.push({name:"contact-form",notice:await formPage.$eval('.form-notice',e=>e.textContent).catch(()=>null),validity:await formPage.$eval('form',e=>({valid:e.checkValidity(),fields:[...e.elements].filter(x=>!x.checkValidity?.()).map(x=>({name:x.name,reason:x.validationMessage,value:x.value}))}))});
await formPage.close();
const routes=["/","/services","/services/ai-development","/services/software-development","/services/mobile-development","/services/cloud-devops","/services/ui-ux-quality-engineering","/solutions","/industries","/portfolio","/technologies","/about","/blog","/contact","/legal/privacy-policy","/legal/terms-and-conditions","/legal/cookie-policy","/sitemap.xml","/robots.txt"];
results.push({name:"routes",statuses:await Promise.all(routes.map(async path=>({path,status:(await fetch(`${baseUrl}${path}`)).status})))});
await browser.close();
console.log(JSON.stringify(results,null,2));
