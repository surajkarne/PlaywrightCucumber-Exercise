import { Then } from '@cucumber/cucumber';

//
// Step: Add a specific product to the cart
//
Then('I will add the {string} to the cart', async function (productName: string) {
  if (!this.page) throw new Error('Page not initialized');

  // Build the selector dynamically based on the product name
  const productId = `#add-to-cart-${productName.toLowerCase().replace(/ /g, '-')}`;
  const addToCartBtn = await this.page.$(productId);

  if (!addToCartBtn) throw new Error(`Add to Cart button for "${productName}" not found`);
  await addToCartBtn.click();
});

//
// Step: Proceed to checkout (click on cart)
//
Then('I will proceed to checkout', async function () {
  if (!this.page) throw new Error('Page not initialized');
  const cartContainer = await this.page.$('#shopping_cart_container');

  if (!cartContainer) throw new Error('Shopping cart container not found');
  await cartContainer.click();
});
