import React from "react";
import { removeCollection, removeToast } from "../redux/features/collectionSlice";
import { useDispatch } from "react-redux";

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCollection = () => {
    dispatch(removeCollection(item.id));
    dispatch(removeToast());
  };

  return (
    <div className="relative h-72 sm:h-80 bg-white rounded-xl overflow-hidden
                w-full sm:w-[48%] lg:w-[31%] xl:w-[23%]">
      <a target="_blank" rel="noreferrer" className="h-full" href={item.url}>
        {item.type === "photo" && (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt={item.title}
          />
        )}

        {item.type === "video" && (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            src={item.src}
          />
        )}

        {item.type === "gif" && (
          <img
            className="h-full w-full object-cover object-center"
            src={item.src}
            alt={item.title}
          />
        )}
      </a>

      <div className="absolute px-3 sm:px-4 py-4 sm:py-6 w-full text-white bottom-0
                flex justify-between items-center bg-black/40">
        <h2 className="text-sm sm:text-lg font-semibold capitalize h-12 sm:h-14 overflow-hidden">
          {item.title}
        </h2>
        <button
          onClick={removeFromCollection}
          className="bg-indigo-600 text-white px-2 sm:px-3 py-1
                   text-sm sm:text-base font-medium rounded active:scale-95"
        >
          Remove
        </button>
      </div>
    </div>
  );
};

export default CollectionCard;
