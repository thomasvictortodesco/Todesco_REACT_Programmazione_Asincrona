export const get_products = async () => {
    const promise= await fetch('../prodotti.json');
    const prodotti= await promise.json();
    return prodotti;
}