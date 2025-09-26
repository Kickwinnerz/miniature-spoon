 // === Demo Results ===
const demoResults = {
  "1": {
    name:"Ali Raza",
    marks:"1080/1100",
    grade:"A+",
    subjects:{
      English:95,
      Urdu:90,
      Math:100,
      Physics:95,
      Chemistry:90,
      Biology:92,
      Islamiat:48,
      PakStudies:45,
      Computer:95,
      Statistics:80
    }
  },
  "2": {
    name:"Ahmad Khan",
    marks:"1055/1100",
    grade:"A",
    subjects:{
      English:88,
      Urdu:85,
      Math:95,
      Physics:90,
      Chemistry:92,
      Biology:89,
      Islamiat:47,
      PakStudies:44,
      Computer:94,
      Statistics:81
    }
  },
  "3": {
    name:"Bilal Hussain",
    marks:"980/1100",
    grade:"A-",
    subjects:{
      English:80,
      Urdu:75,
      Math:90,
      Physics:85,
      Chemistry:82,
      Biology:78,
      Islamiat:45,
      PakStudies:42,
      Computer:85,
      Statistics:68
    }
  },
  "4": { name:"Hassan Ali", marks:"950/1100", grade:"B+" , subjects:{English:78,Urdu:72,Math:88,Physics:80,Chemistry:79,Biology:76,Islamiat:44,PakStudies:40,Computer:82,Statistics:71}},
  "5": { name:"Usman Tariq", marks:"900/1100", grade:"B" , subjects:{English:75,Urdu:70,Math:85,Physics:78,Chemistry:74,Biology:70,Islamiat:43,PakStudies:41,Computer:80,Statistics:64}},
  "6": { name:"Hamza Ahmed", marks:"875/1100", grade:"B-" , subjects:{English:72,Urdu:68,Math:82,Physics:75,Chemistry:72,Biology:69,Islamiat:42,PakStudies:39,Computer:78,Statistics:58}},
  "7": { name:"Saad Malik", marks:"860/1100", grade:"C+" , subjects:{English:70,Urdu:65,Math:80,Physics:73,Chemistry:70,Biology:68,Islamiat:40,PakStudies:38,Computer:75,Statistics:61}},
  "8": { name:"Zain Shah", marks:"845/1100", grade:"C" , subjects:{English:68,Urdu:63,Math:78,Physics:72,Chemistry:69,Biology:66,Islamiat:39,PakStudies:37,Computer:73,Statistics:60}},
  "9": { name:"Farhan Iqbal", marks:"830/1100", grade:"C-" , subjects:{English:66,Urdu:62,Math:77,Physics:70,Chemistry:67,Biology:65,Islamiat:38,PakStudies:36,Computer:72,Statistics:57}},
  "10":{ name:"Imran Saleem", marks:"810/1100", grade:"D+" , subjects:{English:64,Urdu:60,Math:75,Physics:68,Chemistry:65,Biology:63,Islamiat:37,PakStudies:35,Computer:70,Statistics:58}},
  "11":{ name:"Kashif Mehmood", marks:"790/1100", grade:"D" , subjects:{English:62,Urdu:58,Math:72,Physics:66,Chemistry:62,Biology:61,Islamiat:36,PakStudies:34,Computer:68,Statistics:57}},
  "12":{ name:"Tariq Javed", marks:"770/1100", grade:"D-" , subjects:{English:60,Urdu:56,Math:70,Physics:65,Chemistry:60,Biology:59,Islamiat:35,PakStudies:33,Computer:66,Statistics:56}},
  "13":{ name:"Asad Ullah", marks:"750/1100", grade:"E+" , subjects:{English:58,Urdu:55,Math:68,Physics:63,Chemistry:58,Biology:57,Islamiat:34,PakStudies:32,Computer:65,Statistics:55}},
  "14":{ name:"Nouman Akhtar", marks:"720/1100", grade:"E" , subjects:{English:55,Urdu:53,Math:65,Physics:60,Chemistry:55,Biology:54,Islamiat:33,PakStudies:30,Computer:63,Statistics:52}},
  "15":{ name:"Shahid Nawaz", marks:"700/1100", grade:"F" , subjects:{English:50,Urdu:50,Math:60,Physics:55,Chemistry:50,Biology:52,Islamiat:30,PakStudies:28,Computer:60,Statistics:45}}
};

function lookupResult(){
  const r = document.getElementById('rollInput').value.trim();
  const area = document.getElementById('resultArea');
  if(!r){ area.innerText = "Please enter a roll number."; return; }
  const rec = demoResults[r];
  if(!rec) {
    area.innerText = "No record found (demo).";
  } else {
    let subs = "<ul>";
    for(const [sub,mark] of Object.entries(rec.subjects)){
      subs += `<li>${sub}: ${mark}</li>`;
    }
    subs += "</ul>";
    area.innerHTML = `<b>${rec.name}</b> — ${rec.marks} — Grade: ${rec.grade}<br><br><b>Subjects:</b>${subs}`;
  }
}

    // === Daily Post System ===
    const APPROVAL_KEY = "kkcollege2025"; // Sir's secret key
    const postList = document.getElementById("postList");

    function loadPosts(){
      const posts = JSON.parse(localStorage.getItem("collegePosts") || "[]");
      postList.innerHTML = "";
      posts.forEach((p, i)=>{
        const div = document.createElement("div");
        div.className = "post";
        div.innerHTML = `
          <div class="meta">${p.date}</div>
          <div class="content">${p.content}</div>
          ${p.image ? `<img src="${p.image}" style="max-width:100%;margin-top:8px;border-radius:8px;border:1px solid rgba(0,255,0,0.06)">` : ""}
          <button onclick="deletePost(${i})" style="margin-top:6px;font-size:12px">Delete</button>
        `;
        postList.prepend(div);
      });
    }

    function submitPost(){
      const content = document.getElementById("postContent").value.trim();
      const key = document.getElementById("approvalKey").value.trim();
      const file = document.getElementById("postImage").files[0];

      if(!content && !file){ alert("❌ Write something or select an image!"); return; }
      if(key !== APPROVAL_KEY){ alert("❌ Invalid Approval Key!"); return; }

      if(file){
        const reader = new FileReader();
        reader.onload = function(e){ savePost(content, e.target.result); }
        reader.readAsDataURL(file);
      } else {
        savePost(content, null);
      }
    }

    function savePost(content, image){
      const posts = JSON.parse(localStorage.getItem("collegePosts") || "[]");
      posts.push({content, image, date:new Date().toLocaleString()});
      localStorage.setItem("collegePosts", JSON.stringify(posts));
      document.getElementById("postContent").value = "";
      document.getElementById("approvalKey").value = "";
      document.getElementById("postImage").value = "";
      loadPosts();
    }

    function deletePost(index){
      const key = prompt("Enter approval key to delete this post:");
      if(key !== APPROVAL_KEY){ alert("❌ Invalid Key!"); return; }
      const posts = JSON.parse(localStorage.getItem("collegePosts") || "[]");
      posts.splice(index,1);
      localStorage.setItem("collegePosts", JSON.stringify(posts));
      loadPosts();
    }

    loadPosts();