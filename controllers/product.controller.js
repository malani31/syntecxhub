import productModel from "../models/product.model.js";
import ApiResponse from '../utils/apiResponse.js';
import ApiError from "../utils/apiError.js";

const createProduct = async (req,res)=>{
    try {
        const {name,price,description,category,stock}=req.body;
        if(!name || !price || !description || !category || !stock){
            return res.status(400).json({message:"all fields are required"});
        }
        const existproduct= await productModel.findOne({name});
        if(existproduct){
            return res.status(400).json(new ApiError(400,"Product already exists"));
        }
        if(price<=0){   
            return res.status(400).json(new ApiError(400,"Price must be greater than 0"));
        }
        const product =  await productModel.create({name,price,description,category,stock});

        return  res.status(201).json(new ApiResponse(201,"Product created successfully",product));
    } catch (error) {
        console.log(error);
        return  res.status(500).json(new ApiError(500,"Internal Server Error"));
    }
}
const getAllProducts =  async(req,res)=>{
    try {
        const products = await productModel.find();
        return res.status(200).json(new ApiResponse(200,"Products fetched successfully",products));
        
    } catch (error) {
        return res.status(500).json(new ApiError(500,"Internal Server Error"));
    }
}
const getProductById = async (req,res)=>{
    try {
        const id=req.params.id;
        const product = await productModel.findById(id);
        if(!product){
            return res.status(404).json(new ApiError(404,"Product not found"));
        }
        return res.status(200).json(new ApiResponse(200,"Product fetched successfully",product));
    } catch (error) {
        return res.status(500).json(new ApiError(500,"Internal Server Error"));
    }
}
const updateProduct =  async (req,res)=>{
    try {
        const id=req.params.id;
        const {name,price,description,category,stock}=req.body;
        const product = await productModel.findById(id);
           
            if(!product){
                return res.status(404).json(new ApiError(404,"Product not found"));
            }
            if(price<=0){   
                return res.status(400).json(new ApiError(400,"Price must be greater than 0"));
            }
            product.name=name;
            product.price=price;
            product.description=description;
            product.category=category;
            product.stock=stock;
            await product.save();
            return res.status(200).json(new ApiResponse(200,"Product updated successfully",product));

    } catch (error) {
        return res.status(500).json(new ApiError(500,"Internal Server Error"));
    }
}
const deleteProduct = async (req,res)=>{
    try {
        const id=req.params.id;
        const product = await productModel.findByIdAndDelete(id);
        if(!product){
            return res.status(404).json(new ApiError(404,"Product not found"));
        }
        return res.status(200).json(new ApiResponse(200,"Product deleted successfully",product));
    } catch (error) {
        return res.status(500).json(new ApiError(500,"Internal Server Error"));
    }
}

const getProducts= async (req,res)=>{
    try {
        const {category,minPrice,maxPrice,search,sort,page=1,limit=5}=req.query; 

        //Filtering 
        const filter={};

        //category filter
        if(category){
            filter.category=category;
        }
        //price filter
        if(minPrice || maxPrice){
           filter.price={};
           if(minPrice){
            filter.price.$gte=Number(minPrice);
           }
           if(maxPrice){
            filter.price.$lte=Number(maxPrice);
           }
        }
        //search by product name
        if(search){
            filter.name={
                $regex:search,
                $options:"i"
            };
        }
        //sorting
        let sortOption={};

        if(sort){
            if(sort.startsWith("-")){
                sortOption[sort.substring(1)]=-1;
            }else{
                sortOption[sort]=1;
            }
        }
    

        //pagination
        const skip = (Number(page) - 1) * Number(limit);

        const products = await productModel.find(filter)
            .sort(sortOption)
            .skip(skip)
            .limit(Number(limit));

        const totalProducts = await productModel.countDocuments(filter);

        res.status(200).json({
            success: true,
            totalProducts,
            currentPage: Number(page),
            totalPages: Math.ceil(totalProducts / Number(limit)),
            products
        });
    } catch (error) {
        return res.status(500).json(new ApiError(500,"Internal Server Error"));
    }
}

export {createProduct,getAllProducts,getProductById,updateProduct,deleteProduct,getProducts};