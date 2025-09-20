class  CartPage{
  
  // Locators
  Page_Title = '[data-test="title"]';
  Qty_Lable = '[data-test="cart-quantity-label"]';
  Desc_Lable= '[data-test="cart-desc-label"]';
  Cont_Shopping_Buton = '[data-test="continue-shopping"]';
  ChecoutButton = '[data-test="checkout"]';
  Item_Qty = '.cart_quantity';
  Item_Name = '.inventory_item_name';
  Item_Desc = '.inventory_item_desc';
  Item_Price = '.inventory_item_price';
  Item_Remove_Buton = 'button[id^="remove"]';

}

export default CartPage;