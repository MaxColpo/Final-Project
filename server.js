const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || "Student Task Dashboard";
let items = [
 { id: 1, title: "Complete Express API", category: "Back-End", completed: true },
 { id: 2, title: "Connect dashboard to API", category: "Front-End", completed: true },
 { id: 3, title: "Deploy application", category: "Deployment", completed: false }
];
app.use(express.json());
app.use((req,res,next)=>{ console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`); next(); });
app.use(express.static(path.join(__dirname)));
app.get('/api/config',(req,res)=>res.json({appName:APP_NAME}));
app.get('/api/items',(req,res)=>res.json({count:items.length,items}));
app.post('/api/items',(req,res)=>{
 const {title,category}=req.body;
 if(!title || !title.trim()) return res.status(400).json({error:'A title is required.'});
 const item={id:Date.now(),title:title.trim(),category:category?.trim()||'General',completed:false};
 items.push(item); res.status(201).json({message:'Item created successfully.',item});
});
app.patch('/api/items/:id',(req,res)=>{
 const item=items.find(x=>x.id===Number(req.params.id));
 if(!item) return res.status(404).json({error:'Item not found.'});
 if(typeof req.body.completed==='boolean') item.completed=req.body.completed;
 res.json({message:'Item updated successfully.',item});
});
app.delete('/api/items/:id',(req,res)=>{
 const before=items.length; items=items.filter(x=>x.id!==Number(req.params.id));
 if(items.length===before) return res.status(404).json({error:'Item not found.'});
 res.json({message:'Item deleted successfully.'});
});
app.use('/api',(req,res)=>res.status(404).json({error:'API route not found.'}));
app.listen(PORT,()=>console.log(`${APP_NAME} is running on port ${PORT}`));
