/* Add the client's Supabase Project URL and anon/public key here for live, shared reviews.
   Never place a service-role key in browser code. */
const REVIEWS_CONFIG = { url: '', anonKey: '' };
const reviewForm = document.getElementById('reviewForm');
const reviewMessage = document.getElementById('reviewFormMessage');
const reviewList = document.getElementById('approvedReviews');
const LOCAL_REVIEWS_KEY = 'neonStudioLocalReviews';
function renderReview(item){
  const card=document.createElement('article');card.className='review-card';
  const stars=document.createElement('div');stars.className='stars';stars.textContent='★'.repeat(Number(item.rating)||5);
  const quote=document.createElement('p');quote.textContent=item.review;
  const author=document.createElement('small');author.textContent=item.name;
  card.append(stars,quote,author);reviewList.append(card);
}
async function loadApprovedReviews(){
  if(!reviewList)return;
  if(!REVIEWS_CONFIG.url || !REVIEWS_CONFIG.anonKey){
    try{const saved=JSON.parse(localStorage.getItem(LOCAL_REVIEWS_KEY)||'[]');saved.forEach(renderReview);}catch(e){console.warn(e)}
    return;
  }
  try{
    const r=await fetch(`${REVIEWS_CONFIG.url}/rest/v1/reviews?select=name,rating,review,created_at&status=eq.approved&order=created_at.desc`,{headers:{apikey:REVIEWS_CONFIG.anonKey,Authorization:`Bearer ${REVIEWS_CONFIG.anonKey}`} });
    if(!r.ok) throw new Error('Unable to load reviews');
    const items=await r.json();reviewList.replaceChildren();items.forEach(renderReview);
  }catch(e){console.warn(e);}
}
if(reviewForm){
 reviewForm.addEventListener('submit',async e=>{
  e.preventDefault();
  const data=new FormData(reviewForm);
  const payload={name:String(data.get('name')).trim(),rating:Number(data.get('rating')),review:String(data.get('review')).trim()};
  if(!payload.name || !payload.review || payload.rating<1 || payload.rating>5){reviewMessage.textContent='Please complete all three fields.';return;}
  const button=reviewForm.querySelector('button[type="submit"]');button.disabled=true;button.textContent='Submitting…';
  try{
   if(!REVIEWS_CONFIG.url || !REVIEWS_CONFIG.anonKey){
     const saved=JSON.parse(localStorage.getItem(LOCAL_REVIEWS_KEY)||'[]');saved.unshift(payload);localStorage.setItem(LOCAL_REVIEWS_KEY,JSON.stringify(saved.slice(0,20)));
     renderReview(payload);reviewForm.reset();reviewMessage.textContent='Review saved in this browser preview. Connect Supabase to receive reviews from all visitors.';
   }else{
     const response=await fetch(`${REVIEWS_CONFIG.url}/rest/v1/reviews`,{method:'POST',headers:{apikey:REVIEWS_CONFIG.anonKey,Authorization:`Bearer ${REVIEWS_CONFIG.anonKey}`,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({...payload,status:'pending'})});
     if(!response.ok) throw new Error('Submission failed');
     reviewForm.reset();reviewMessage.textContent='Thank you! Your review has been submitted and will appear after approval.';
   }
  }catch(err){reviewMessage.textContent='We could not submit your review. Please try again.';}
  finally{button.disabled=false;button.textContent='Submit Review';}
 });
}
loadApprovedReviews();
