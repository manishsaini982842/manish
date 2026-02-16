// 🔹 Smooth scroll for menu links
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function(e){
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior:"smooth" });
    });
  });
  
  
  // 🔹 Typing effect in hero section
  const text = "IT Support | Data Entry | Computer Operator";
  let i = 0;
  
  function typing(){
    if(i < text.length){
      document.querySelector(".hero p").innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 50);
    }
  }
  document.querySelector(".hero p").innerHTML = "";
  typing();
  
  
  // 🔹 Scroll animation (fade in)
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  });
  
  document.querySelectorAll("section").forEach(sec=>{
    sec.classList.add("hidden");
    observer.observe(sec);
  });
  
  
  // 🔹 Contact button popup
  function showMsg(){
    alert("Thanks👍");
  }
  
  
 // WhatsApp function

    function sendWhatsApp(){

        let message = "Hello Manish, I saw your portfolio and want to contact you.";
      
        let url = "https://wa.me/qr/KT3NSTUHMPINB1?text=" + encodeURIComponent(message);
      
        window.open(url, "_blank");
      }
      
  
  