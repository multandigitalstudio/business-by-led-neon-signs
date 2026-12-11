(() => {
  const $ = (id) => document.getElementById(id);
  const config = {
    // DEMO VALUES ONLY. Replace with the client's approved supplier/manufacturing rates.
    currency: "USD",
    setupFee: 35,
    pricePerInch: 4,
    pricePerCharacter: 1.5,
    backingFees: { clear: 20, cut: 30, none: 0 },
    rgbMultiplier: 1.15
  };
  const fontClasses = {
    "Barcelona":"font-barcelona","Wild Script":"font-wild-script","Alexa":"font-alexa","Austin":"font-austin",
    "Avante":"font-avante","Bayview":"font-bayview","Beachfront":"font-beachfront","Chelsea":"font-chelsea",
    "Classic":"font-classic","Monaco":"font-monaco","Northshore":"font-northshore","Rocket":"font-rocket","Vintage":"font-vintage"
  };
  const colors = {
    "White":"#ffffff","Warm White":"#ffe6bd","Pink":"#ff72c6","Red":"#f04443","Orange":"#ff8b35",
    "Lemon Yellow":"#eaff48","Golden Yellow":"#e8b82f","Green":"#42d77d","Ice Blue":"#83eaff",
    "Blue":"#347cff","Purple":"#a56aff"
  };
  let mainColour = "White";
  let letterColors = [];
  let selectedLetter = 0;
  let currentText = "";

  function money(value) {
    return new Intl.NumberFormat("en-US",{style:"currency",currency:config.currency,maximumFractionDigits:2}).format(value);
  }
  function getText(){ return ($("signText").value || "").trim() || "YOUR SIGN"; }
  function renderLetters() {
    const text = getText();
    currentText = text;
    letterColors = Array.from(text).map((_,i)=>letterColors[i] || colors[mainColour]);
    if(selectedLetter >= text.length) selectedLetter = Math.max(0,text.length-1);
    $("letterEditor").innerHTML = "";
    Array.from(text).forEach((ch,i)=>{
      const btn=document.createElement("button");
      btn.type="button";btn.className="letter-chip"+(i===selectedLetter?" selected":"");
      btn.textContent=ch===" "?"␠":ch;btn.style.color=letterColors[i];btn.setAttribute("aria-label","Select letter "+ch+" at position "+(i+1));
      btn.addEventListener("click",()=>{selectedLetter=i;renderLetters();});
      $("letterEditor").appendChild(btn);
    });
    $("letterColour").disabled = !text.length;
    $("letterColour").value = letterColors[selectedLetter] || colors[mainColour];
    updatePreview();
  }
  function updatePreview() {
    const text=getText(), preview=$("signPreview");
    preview.innerHTML="";
    Array.from(text).forEach((ch,i)=>{
      const span=document.createElement("span");span.textContent=ch===" "?"\u00a0":ch;
      const col=letterColors[i] || colors[mainColour];span.style.color=col;span.style.textShadow=`0 0 4px ${col},0 0 12px ${col},0 0 25px ${col},0 0 42px ${col}`;
      preview.appendChild(span);
    });
    const f=$("fontChoice").value, cls=fontClasses[f] || "font-barcelona";
    preview.className="sign-preview "+cls;$("fontSample").className="font-sample "+cls;$("fontSample").textContent=text;
    $("fontSample").style.color=colors[mainColour];$("fontSample").style.textShadow=`0 0 8px ${colors[mainColour]}`;
    $("charCount").textContent=text.length;
    $("sumText").textContent=text;$("sumFont").textContent=f;$("sumColour").textContent=mainColour;
    $("sumChars").textContent=text.length;
    calculatePrice();
  }
  function calculatePrice() {
    const width=Number($("widthRange").value), chars=getText().replace(/\s/g,"").length;
    const backing=$("backingChoice").value;
    let total=config.setupFee+(width*config.pricePerInch)+(chars*config.pricePerCharacter)+(config.backingFees[backing]||0);
    if(mainColour==="RGB") total*=config.rgbMultiplier;
    $("priceValue").textContent=money(total);
    $("priceNote").textContent="DEMO ESTIMATE — replace sample rates with supplier-approved pricing before launch.";
    $("sumWidth").textContent=width;
    $("sumBacking").textContent=$("backingChoice").selectedOptions[0].textContent;
  }
  function setMainColour(name) {
    mainColour=name;
    document.querySelectorAll(".colour-option").forEach(b=>b.classList.toggle("selected",b.dataset.colour===name));
    letterColors=Array.from(getText()).map(()=>name==="RGB"?"#ff72c6":colors[name]);
    renderLetters();
  }
  document.addEventListener("DOMContentLoaded",()=>{
    const year=document.querySelector("[data-year]");if(year)year.textContent=new Date().getFullYear();
    $("signText").addEventListener("input",()=>{letterColors=[];selectedLetter=0;renderLetters();});
    $("fontChoice").addEventListener("change",updatePreview);
    $("widthRange").addEventListener("input",()=>{$("widthValue").textContent=$("widthRange").value;calculatePrice();});
    $("backingChoice").addEventListener("change",calculatePrice);
    document.querySelectorAll(".colour-option").forEach(b=>b.addEventListener("click",()=>setMainColour(b.dataset.colour)));
    $("letterColour").addEventListener("change",()=>{if(currentText.length){letterColors[selectedLetter]=$("letterColour").value;renderLetters();}});
    document.querySelectorAll(".bg-option").forEach(b=>b.addEventListener("click",()=>{
      document.querySelectorAll(".bg-option").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");
      $("signStage").className="sign-stage"+(b.dataset.bg==="dark"?"":" bg-"+b.dataset.bg);
    }));
    $("continueOrder").addEventListener("click",()=>{
      const summary=[
        "Custom LED Neon Sign Enquiry",
        "Text: "+getText(),
        "Font: "+$("fontChoice").value,
        "Main colour: "+mainColour,
        "Width: "+$("widthRange").value+" inches",
        "Backing: "+$("backingChoice").selectedOptions[0].textContent,
        "Sample estimated price: "+$("priceValue").textContent,
        "Note: Sample estimate only; final quote requires supplier-confirmed rates."
      ].join("\n");
      const url="contact.html?design="+encodeURIComponent(summary);
      window.location.href=url;
    });
    renderLetters();calculatePrice();
  });
})();