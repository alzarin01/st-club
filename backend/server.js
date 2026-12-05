import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
const __dirname=path.dirname(fileURLToPath(import.meta.url));
const app=express(); app.use(cors()); app.use(express.json());
const DATA=process.env.DATA_FILE||path.join(__dirname,'data.json');
const secret=process.env.JWT_SECRET||'local-practice-secret-change-before-deploy';
const initial={users:[],events:[{id:1,title:'Welcome Week',description:'Meet new students and explore campus life.',date:'2026-12-15'}],clubs:[{id:1,name:'Programming Club',description:'Build projects, learn coding and take part in workshops.'},{id:2,name:'Photography Club',description:'Explore photography and share your creative work.'}],registrations:[],joins:[]};
function read(){try{return JSON.parse(fs.readFileSync(DATA,'utf8'))}catch{return structuredClone(initial)}}
function write(d){fs.mkdirSync(path.dirname(DATA),{recursive:true});fs.writeFileSync(DATA,JSON.stringify(d,null,2))}
let db=read();
async function seed(){if(!db.users.length){db.users=[{id:1,name:'University Admin',email:'admin@university.edu',password:await bcrypt.hash('Admin123!',10),role:'admin'},{id:2,name:'Demo Student',email:'student@university.edu',password:await bcrypt.hash('Student123!',10),role:'student'}];write(db)}}
await seed();
function auth(req,res,next){const h=req.headers.authorization||'';try{req.user=jwt.verify(h.replace('Bearer ',''),secret);next()}catch{return res.status(401).json({error:'Please sign in first'})}}
function admin(req,res,next){if(req.user.role!=='admin')return res.status(403).json({error:'Admin access required'});next()}
app.get('/api/health',(req,res)=>res.json({status:'ok'}));
app.post('/api/auth/login',async(req,res)=>{const u=db.users.find(x=>x.email===req.body.email);if(!u||!(await bcrypt.compare(req.body.password||'',u.password)))return res.status(401).json({error:'Incorrect email or password'});const token=jwt.sign({id:u.id,name:u.name,email:u.email,role:u.role},secret,{expiresIn:'7d'});res.json({token,user:{id:u.id,name:u.name,email:u.email,role:u.role}})});
app.get('/api/events',(req,res)=>res.json(db.events));
app.post('/api/events',auth,admin,(req,res)=>{const {title,description,date}=req.body;if(!title||!description||!date)return res.status(400).json({error:'Please complete all fields'});const e={id:Date.now(),title,description,date};db.events.unshift(e);write(db);res.json(e)});
app.delete('/api/events/:id',auth,admin,(req,res)=>{db.events=db.events.filter(e=>e.id!==Number(req.params.id));write(db);res.json({message:'Event deleted'})});
app.post('/api/events/:id/register',auth,(req,res)=>{if(db.registrations.some(x=>x.eventId===Number(req.params.id)&&x.userId===req.user.id))return res.status(409).json({error:'Already registered'});db.registrations.push({eventId:Number(req.params.id),userId:req.user.id});write(db);res.json({message:'Registration successful'})});
app.get('/api/clubs',(req,res)=>res.json(db.clubs));
app.post('/api/clubs/:id/join',auth,(req,res)=>{if(db.joins.some(x=>x.clubId===Number(req.params.id)&&x.userId===req.user.id))return res.status(409).json({error:'Request already submitted'});db.joins.push({clubId:Number(req.params.id),userId:req.user.id,status:'pending'});write(db);res.json({message:'Join request submitted'})});
const dist=path.resolve(__dirname,'../dist');if(fs.existsSync(dist)){app.use(express.static(dist));app.get('*',(req,res)=>res.sendFile(path.join(dist,'index.html')))}
const port=process.env.PORT||5000;app.listen(port,'0.0.0.0',()=>console.log('Server running on port '+port));