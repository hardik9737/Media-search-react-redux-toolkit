import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCollection } from "../redux/features/collectionSlice";
import CollectionCard from "../componentes/CollectionCard";

const CollectionPage = () => {
  const collection = useSelector((state) => state.collection.items);

  const dispatch=useDispatch()

  const cleraAll = ()=>{
    dispatch(clearCollection())
    
  }

  return (

    
    <div className=" overflow-auto px-10 py-6">
      {collection.length>0?  <div className="flex justify-between mb-6">
        <h2 className="text-2xl font-medium"> Your Collection</h2>
        <button onClick={()=>{
          cleraAll()
        }}  className=" active:scale-95 bg-red-600 px-8 py-3 text-lg font-medium rounded transition cursor-pointer"> Clear Collection </button>
      </div>:  <h2 className="text-5xl  py-10  text-gray-300  text-center font-medium ">Collection is Empty</h2>}
      
      <div className="flex justify-start w-full flex-wrap gap-6">
      {collection.map((item) => (
        <CollectionCard key={item.id} item={item} />
      ))}
    </div>
    </div>
  );
};

export default CollectionPage;
