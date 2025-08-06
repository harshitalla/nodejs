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
    // else if(req.url=="/addproduct" && req.method=="POST")
    // {
    //     res.end("you can add products");
    //     let newproduct="";
    //     req.on('data',(chunk)=>{
    //         newproduct+=chunk;
    //     })
    //     req.on('end',()=>{
    //         productList.push(JSON.parse(newproduct));
    //         res.end("product addded successfully");
    //     })
    // }
    else if(req.url.startsWith("/deleteproduct/") && req.method=="DELETE")
    {
        const id=req.url.split('/')[2];
        const index=productList.findIndex(e=>e.productId==id);
        if(index!=-1)
        {
            productList.splice(index,1);
            res.end("element deleted");
        }
        else{
            res.end("product not found");
        }
    }
})
var port=4300;
server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})