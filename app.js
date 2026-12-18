(() => {
  const p = window.PROFILE || {};
  const phone = String(p.whatsapp || "").replace(/[^0-9]/g,"").replace(/^0/,"62");
  const email = String(p.email || "").trim();
  const instagram = String(p.instagram || "").trim().replace(/^@/,"").replace(/^https?:\/\/(?:www\.)?instagram\.com\//i,"").replace(/\/$/,"");
  const entries = {
    whatsapp: {detail: phone ? "+"+phone : "", url: phone ? "https://wa.me/"+phone : "", action:"Chat"},
    email: {detail: email, url: email ? "mailto:"+email : "", action:"Kirim"},
    instagram: {detail: instagram ? "@"+instagram : "", url: instagram ? "https://www.instagram.com/"+encodeURIComponent(instagram)+"/" : "", action:"Lihat"}
  };
  document.querySelectorAll(".contact-row").forEach(row => {
    const data=entries[row.dataset.kind];
    row.querySelector(".contact-detail").textContent=data.detail || "Belum ditambahkan";
    if(!data.url){row.classList.add("unavailable");return}
    const link=document.createElement("a");
    link.className=row.className;
    link.href=data.url;
    link.dataset.kind=row.dataset.kind;
    if(row.dataset.kind!=="email"){link.target="_blank";link.rel="noopener noreferrer"}
    link.append(...row.childNodes);
    link.querySelector(".contact-action").textContent=data.action;
    row.replaceWith(link);
  });
})();
