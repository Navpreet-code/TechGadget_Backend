import { Cart_model } from "../Models/Cart_Model.js";

// Add Cart with Increment of Price and Quantity (Cart_Model)
export const AddCart= async (req,resp)=>{
    console.log("ftn call")
    const {ProductId,Title,Price,Quantity,Image}= req.body;
    
    // const UserId = "68b6c30bba25bbf99f84a9d1";
    const UserId = req.User;
    console.log(req.User)
    let Cart_data = await Cart_model.findOne({UserId})

    if(!Cart_data){
        Cart_data = new Cart_model ({UserId,items:[]})

    }

    const CartItem=Cart_data.items.findIndex(
        (item)=> item?.ProductId?.toString() === ProductId
    )

    if (CartItem > -1){
        Cart_data.items[CartItem].Quantity +=Number(Quantity);
        Cart_data.items[CartItem].Price +=Price*Quantity;
    }

    else{
       Cart_data.items.push({ProductId,Title,Price,Quantity,Image});
    }
    await Cart_data.save()
    resp.json({Message:"Items Added To Cart", Cart_data})
}

//Get User Cart (Cart_Model)
export const UserCart = async (req,resp)=>{
    // const UserId= "68b6c30bba25bbf99f84a9d1";
    const UserId = req.User;
    let Cart_data = await Cart_model.findOne({UserId})
    if (!Cart_data){
        console.log({Message:"Cart Not Found"})
    }
    resp.json ({Message:"User Cart",Cart_data})
}

// Remove Cart (Cart_Model)
export const RemoveCart = async (req,resp)=>{
    const ProductId = req.params.ProductId;
    // const UserId = "68b6c30bba25bbf99f84a9d1";
    const UserId = req.User;

    let Cart_data = await Cart_model.findOne({UserId})
    if(!Cart_data){
        return resp.json({Message: "Cart Not Found"})
    }

    Cart_data.items=Cart_data.items.filter(
        (item)=> item.ProductId.toString() !== ProductId
    )
    Cart_data.save()
    resp.json ({Message: "Product Remove From Cart"})
}

// Clear Cart
export const ClearCart = async (req,resp)=>{
    // const UserId="68b6c30bba25bbf99f84a9d1";
    const UserId = req.User;
    let Cart_data = await Cart_model.findOne({UserId})
    if (!Cart_data){
        Cart_data = new Cart_model ({UserId,items: []})
    }
    else{
        Cart_data.items=[]
    }

    await Cart_data.save()
    resp.json({Message:"Cart Clear"})
}

// Decrease Quantity
export const DecreaseQty= async (req,resp)=>{
    const {ProductId,Quantity}= req.body;

    // const UserId="68b6c30bba25bbf99f84a9d1";
    const UserId = req.User;
    let Cart_data= await Cart_model.findOne({UserId})

    if(!Cart_data){
        Cart_data=new Cart_model ({UserId, items: []})
    }

    const CartItem = Cart_data.items.findIndex(
        (item)=>item.ProductId.toString()=== ProductId
    )

    if (CartItem>-1){
        const item = Cart_data.items[CartItem]

        if (item.Quantity> Quantity){
            const PricePerUnit = item.Price/item.Quantity
            item.Quantity -= Quantity
            item.Price -= PricePerUnit*Quantity
        }

        else{
            Cart_data.items.splice(CartItem,1)
        }
    }

    else{
        return resp.json ({Message:"Invalid Product ID"})
    }

    await Cart_data.save()
    resp.json({Message:"Item Quantity Is Decreased", Cart_data})
}

