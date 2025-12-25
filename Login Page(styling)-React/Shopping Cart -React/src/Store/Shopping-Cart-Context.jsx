import { createContext,useReducer } from "react";
import { DUMMY_PRODUCTS } from "../dummy-products";

export const CartContext = createContext({        // Creating a context value// 
    items : [] ,
    addItemToCart: () =>{

    },
    updateItemQuantity:() =>{
        
    }                                 // default value is used here for the autoCompletion// 

})

function ShoppingCartReducer(state,action){          // reducer function // triggered when the dispatch function action is utilized //
  if(action.type === 'ADD_ITEMS'){     
    const updatedItems = [...state.items];
    
          const existingCartItemIndex = updatedItems.findIndex(
            (cartItem) => cartItem.id === action.payload
          );
          const existingCartItem = updatedItems[existingCartItemIndex];
    
          if (existingCartItem) {
            const updatedItem = {
              ...existingCartItem,
              quantity: existingCartItem.quantity + 1,
            };
            updatedItems[existingCartItemIndex] = updatedItem;
          } else {
            const product = DUMMY_PRODUCTS.find((product) => product.id === action.payload);
            updatedItems.push({
              id: action.payload,
              name: product.title,
              price: product.price,
              quantity: 1,
            });
          }
    
          return {
            items: updatedItems,
          };
  }
  if(action.type === "UPDATE_ITEM"){
    const updatedItems = [...state.items];                 
          const updatedItemIndex = updatedItems.findIndex(
            (item) => item.id === action.payload.productId
          );
    
          const updatedItem = {
            ...updatedItems[updatedItemIndex],
          };
    
          updatedItem.quantity += action.payload.amount;
    
          if (updatedItem.quantity <= 0) {
            updatedItems.splice(updatedItemIndex, 1);
          } else {
            updatedItems[updatedItemIndex] = updatedItem;
          }
    
          return {
            items: updatedItems,
          };

  }         
  return state          // updatedstate value is being return to the shoppingcart state //

}

export function CartContextProvider({children}){

  const [ShoppingCartState,ShoppingCartDispatch] = useReducer(ShoppingCartReducer,{    // useReducer connect with reducer function //
    items:[]
  })

 // const [shoppingCart, setShoppingCart] = useState({  // no need of state because of reducer hook //
   //     items: [],
  //});
    
    function handleAddItemToCart(id) {
      ShoppingCartDispatch({               // dispatching of action // Add_ITEMS//
        type: 'ADD_ITEMS',
        payload: id
      })
    };
    
    
    function handleUpdateCartItemQuantity(productId, amount) {
      ShoppingCartDispatch({
        type: 'UPDATE_ITEM',
        payload:{
          productId: productId,
          amount: amount
        }
      })
       
    }                          
    
    const ctxValue = {                // Linking Context to State //
        items:ShoppingCartState.items,
        addItemToCart:handleAddItemToCart,
        updateItemQuantity:handleUpdateCartItemQuantity
    }

    return<CartContext.Provider value={ctxValue}>
        {children}
    </CartContext.Provider>
      
}

