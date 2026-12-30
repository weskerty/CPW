addEventListener('error',async e=>{
  if(self.CPW_OK||sessionStorage.cpw_r)return;sessionStorage.cpw_r=1;
  try{const l=JSON.parse((await(await fetch('lista.js',{cache:'reload'})).text()).slice(8));await Promise.all(Object.keys(l).filter(p=>/^(src|lib)\/.*js$|^index\.html$/.test(p)).map(p=>fetch(p,{cache:'reload'})));}catch(x){}
  location.reload();
});
