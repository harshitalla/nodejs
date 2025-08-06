var products=[
    {
        productId:'1',
        productName:"vivo",
        productDescription:"Phone",
        productcategory:"phone",
        productPrice:"5000"

    },
    {
        productId:'2',
        productName:"realme",
        productDescription:"Phone",
        productcategory:"phone",
        productPrice:"52000"

    },
    {
        productId:'3',
        productName:"samsung",
        productDescription:"Phone",
        productcategory:"phone",
        productPrice:"6000"

    },
    {
        productId:'4',
        productName:"redme",
        productDescription:"Phone",
        productcategory:"phone",
        productPrice:"7000"

    }
]
function getproducts(){
    return products;
}
exports.get=getproducts;