(() => {
 const $ = id => document.getElementById(id);
 const textInput=$('signText'), fontSelect=$('fontSelect'), widthRange=$('widthRange'), heightRange=$('heightRange');
 const previewText=$('previewText'), previewLogo=$('previewLogo'), previewStage=$('previewStage'), previewSign=document.querySelector('.preview-sign');
 const previewWidth=$('previewWidth'), widthValue=$('widthValue'), summaryWidth=$('summaryWidth'), summaryHeight=$('summaryHeight'), heightSelect=$('heightSelect'), estimatePrice=$('estimatePrice');
 let selectedColour='#ff343f', secondColour='#27e7ff', mode='text', uploadedLogoUrl=null, selectedLetter=-1, letterSettings={};
 // Original website price tiers (USD), mapped to the width selector as size bands.
 const priceBands=[
   {max:11,name:'Mini',price:84},{max:15,name:'Extra Small',price:95},
   {max:19,name:'Small',price:118},{max:23,name:'Medium',price:134},
   {max:27,name:'Large',price:170},{max:31,name:'X Large',price:180},
   {max:35,name:'XX Large',price:211},{max:40,name:'Supersized',price:281}
 ];
 function getPrice(w){return priceBands.find(x=>w<=x.max)||priceBands[priceBands.length-1]}
 function currentHeight(){return Number(heightRange.value)}
 function buildLetters(value){
   previewText.replaceChildren();
   [...value].forEach((ch,i)=>{
     const span=document.createElement('span');span.className='letter'+(i===selectedLetter?' active-letter':'');span.textContent=ch===' '?'\u00a0':ch;
     const st=letterSettings[i]||{};const col=st.colour||selectedColour;
     span.style.color=col;span.style.fontSize=(st.size||100)+'%';span.style.textShadow=`0 0 4px ${col},0 0 10px ${col},0 0 22px ${col}`;
     span.addEventListener('click',()=>{selectedLetter=i;$('letterSize').value=st.size||100;$('letterSizeValue').value=(st.size||100)+'%';$('letterColour').value=st.colour||selectedColour;buildLetters(value)});
     previewText.appendChild(span);
   });
   if($('mixEnabled').checked && selectedLetter<0){
     previewText.style.background=`linear-gradient(90deg,${selectedColour},${secondColour})`;previewText.style.webkitBackgroundClip='text';previewText.style.backgroundClip='text';previewText.style.color='transparent';
     previewText.querySelectorAll('.letter').forEach(x=>{x.style.color='transparent';x.style.textShadow=`0 0 5px ${selectedColour},0 0 14px ${secondColour}`});
   }else{previewText.style.background='none';previewText.style.webkitBackgroundClip='initial';previewText.style.color='';}
 }
 function update(){
   const w=Math.min(40,Math.max(8,Number(widthRange.value))), h=currentHeight(), tier=getPrice(w);
   widthValue.value=w;if(previewWidth)previewWidth.textContent=w+'"';summaryWidth.textContent=w+' inches';summaryHeight.textContent=h+' inches';
   const price=tier.price;
   estimatePrice.textContent='$'+Math.round(price).toLocaleString('en-US')+' USD';
   estimatePrice.title=`${tier.name} size tier`;
   // Scale the sign itself without adding dimension labels over the artwork.
   previewSign.style.width=Math.max(32,Math.min(94,(w/40)*94))+'%';
   previewSign.style.maxWidth='94%';previewSign.style.minWidth='0';
   previewSign.style.setProperty('--sign-height',Math.max(70,h*9)+'px');
   $('heightValue').value=h;
   if(mode==='text'){
     previewText.hidden=false;previewLogo.hidden=true;buildLetters(textInput.value.trim()||'YOUR IDEA');
     previewText.style.fontFamily=`'${fontSelect.value}', cursive`;
     const chars=Math.max(5,(textInput.value||'YOUR IDEA').length);
     previewText.style.fontSize=Math.max(16,Math.min(104,(410/chars)*(w/24)*(h/14)))+'px';
     previewText.style.lineHeight='1.12';
   }else{
     previewText.hidden=true;previewLogo.hidden=false;previewLogo.style.width='100%';previewLogo.style.height='auto';previewLogo.style.maxHeight=Math.max(70,h*9)+'px';
     previewLogo.style.filter=`drop-shadow(0 0 4px ${selectedColour}) drop-shadow(0 0 12px ${selectedColour}) drop-shadow(0 0 22px ${selectedColour})`;
   }
 }
 textInput.addEventListener('input',()=>{selectedLetter=-1;letterSettings={};update()});fontSelect.addEventListener('change',update);widthRange.addEventListener('input',update);heightRange.addEventListener('input',()=>{heightSelect.value='custom';update()});
 heightSelect.addEventListener('change',()=>{if(heightSelect.value!=='custom')heightRange.value=heightSelect.value;update()});
 function chooseColour(c){selectedColour=c;$('customColour').value=c;document.querySelectorAll('.colour-dot').forEach(b=>b.classList.toggle('selected',b.dataset.colour.toLowerCase()===c.toLowerCase()));update()}
 document.querySelectorAll('.colour-dot').forEach(btn=>btn.addEventListener('click',()=>chooseColour(btn.dataset.colour)));
 $('customColour').addEventListener('input',e=>chooseColour(e.target.value));$('mixColour').addEventListener('input',e=>{secondColour=e.target.value;update()});$('mixEnabled').addEventListener('change',update);
 $('letterSize').addEventListener('input',e=>{if(selectedLetter<0)return;letterSettings[selectedLetter]={...(letterSettings[selectedLetter]||{}),size:Number(e.target.value)};$('letterSizeValue').value=e.target.value+'%';update()});
 $('letterColour').addEventListener('input',e=>{if(selectedLetter<0)return;letterSettings[selectedLetter]={...(letterSettings[selectedLetter]||{}),colour:e.target.value};update()});
 document.querySelectorAll('.choice-tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.choice-tab').forEach(b=>b.classList.toggle('active',b===btn));mode=btn.dataset.mode;$('textControls').hidden=mode!=='text';$('logoControls').hidden=mode!=='logo';update()}));
 $('logoUpload').addEventListener('change',e=>{const file=e.target.files[0];if(!file)return;if(file.size>5*1024*1024){alert('Please choose an image smaller than 5 MB.');e.target.value='';return}if(uploadedLogoUrl)URL.revokeObjectURL(uploadedLogoUrl);uploadedLogoUrl=URL.createObjectURL(file);previewLogo.src=uploadedLogoUrl;update()});
 $('backgroundSelect').addEventListener('change',e=>{previewStage.className='preview-stage bg-'+e.target.value;});
 update();
})();
