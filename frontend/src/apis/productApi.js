export const createProducts = async (product) => {
    const data = new FormData();
    Object.entries(product).map(([key,value])=>{
        data.append(key,value);
    });

    try{
        const response = await fetch('http://localhost:5000/api/product/create',{
            method:"POST",
            body:data,
            credentials:'include'
        })

        if(!response.ok){
            return "error vago"
        }
                const productdata = await response.json();
                return productdata;


    }catch(error){
        throw new Error(error);
    }

}