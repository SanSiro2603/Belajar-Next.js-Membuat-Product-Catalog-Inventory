export type Product = {
    id: string;
    name : string;
    price : number;
    stock : number;
    category : string;
};
export const products: Product[] = [
    {
        id : "p1",
        name : "Wireless Mouse",
        price : 160000,
        stock : 25,
        category : "Electronics",
    },
    {
        id : "p2",
        name : "Mechanical Keyboard",
        price : 750000,
        stock : 25,
        category : "Electronics",
    },
    {
        id : "p3",
        name : "Office Chair",
        price : 12500000,
        stock : 25,
        category : "Furniture",
    },
];
