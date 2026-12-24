import { createSlice } from "@reduxjs/toolkit";
const productSlice = createSlice({
    name: "products",
    initialState: {
        items: [
            {
                id: 1,
                name: "flower vase",
                price: 29.99,
                image: "https://m.media-amazon.com/images/I/81NLPO1iUQL._SX679_.jpg",
                description: "A beautiful flower vase to decorate your home."
            },
            {
                id: 2,
                name: "table lamp",
                price: 49.99,
                image: "https://m.media-amazon.com/images/I/61OGkOifVoL._SX679_.jpg",
                description: "A stylish table lamp to brighten up your space."
            },
            {
                id: 3,
                name: "wall art",
                price: 19.99,
                image: "https://m.media-amazon.com/images/I/61jPI3VnaML._SX679_.jpg",
                description: "A art will give you some good vibes."
            },
            {
                id:4,
                name:"candle holder",
                price: 15.99,
                image:"https://m.media-amazon.com/images/I/41rkyupo8CL._SY300_SX300_QL70_FMwebp_.jpg",
                description: "A decorative candle holder to create a cozy ambiance."
            },
            {
                id:5,
                name:"lights",
                price: 29.99,
                image: "https://m.media-amazon.com/images/I/512NNa83xwL._SX342_SY445_QL70_FMwebp_.jpg",
                description: "A stylish light fixture to brighten up your space."
            },
            {
                id:6,
                name:"wall clock",
                price: 39.99,
                image: "https://m.media-amazon.com/images/I/71PPAAcnLbL._SX679_.jpg",
                description: "A decorative wall clock to add a touch of elegance to your room."
            },
            {
                id:7,
                name:"bookshelf",
                price: 79.99,
                image: "https://m.media-amazon.com/images/I/51ikpZpo0VL._SY300_SX300_QL70_FMwebp_.jpg",
                description: "A sturdy bookshelf to organize your books and decor."
            },
            {
                id:8,
                name:"area rug",
                price: 99.99,
                image: "https://m.media-amazon.com/images/I/51BqAGdCe2L._SY300_SX300_QL70_FMwebp_.jpg",
                description: "A soft and stylish area rug to enhance your living space."
            }
        ]
    },
    reducers: {}
});
export default productSlice.reducer;