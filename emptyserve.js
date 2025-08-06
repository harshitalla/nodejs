var http=require('http');
var products=require("./product");
var productList=products.get();
const server=http.createServer((req,res)=>{
    res.writeHead(200,'content-type','text/json');
    if(req.url=="/products" && req.method=="GET"){
       res.end(JSON.stringify(productList));
    }
    else if(req.url.startsWith("/filteredprds/") && req.method=="GET"){
        var price=parseInt(req.url.split("/")[2]);
        var filteredProducts=[];
        console.log("price:",price);
        console.log("productlist",productList);
        
        filteredProducts=productList.filter(e=>e.productPrice<=price);
       
        res.end(JSON.stringify(filteredProducts));
    
    }

})
var port=4400;
server.listen(port,()=>{
    console.log(`server running on http://localhost:${port}`)
})