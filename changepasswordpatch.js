var http=require('http');
var usr = require('./logindetails');
var userdata=usr.ur();

const server=http.createServer((req , res)=>{
    res.writeHead(200,'content-type','text/json');
    if(req.url=='/user'&&req.method=='GET'){
        res.end(JSON.stringify(userdata))
    }

    else if(req.url.startsWith("/changepwd/") &&  req.method=="PATCH"){
        const pd=req.url.split('/')[2];
        let newpwd="";
        req.on('data',(chunk)=>{
            newpwd+=chunk;
        });
        req.on('end',()=>{
        const ix=userdata.findIndex(e=>e.username==pd);
        var dt=userdata[ix]
        const updatedpwd=JSON.parse(newpwd)
        dt.password=updatedpwd.password
        if(ix!=-1){
            userdata.splice(ix,1,dt)
            res.end("updated success")
        }
        else{
            res.end("not updated found")
        }
    })
}
})
var port=4400;
server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})
