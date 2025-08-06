var http=require('http');
var products=require("./product");
var productList=products.get();
const server=http.createServer((req,res)=>{
    res.writeHead(200,'content-type','text/json');
    if(req.url=="/home" && req.method=="GET")
    {
    res.end("Welcome Home");
    }
    else if(req.url=="/products" && req.method=="GET")
    {
        res.end(JSON.stringify(productList));
        res.end("you will receive products");
    }
    else if(req.url=="/addproduct" && req.method=="POST")
    {
        res.end("you can add products");
    }
})
var port=4300;
server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})
