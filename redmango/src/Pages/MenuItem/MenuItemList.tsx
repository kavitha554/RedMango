import React, { useEffect, useState } from "react";
import {
  useDeleteMenuItemMutation,
  useGetMenuItemsQuery,
} from "../../Apis/menuItemApi";
import { toast } from "react-toastify";
import { MainLoader } from "../../Components/Page/Common";
import { menuItemModel } from "../../Interfaces";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
// import RootState from your Redux store definition, adjust the path as needed
import { RootState } from "../../Storage/Redux/store";
import { setMenuItem } from "../../Storage/Redux/menuItemSlice";
import { MenuItemCard } from "../../Components/Page/Home";
function MenuItemList() {
  const [menuItems, setMenuItems] = useState<menuItemModel[]>([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [categoryList, setCategoryList] = useState([""]);
  const [deleteMenuItem] = useDeleteMenuItemMutation();
  const { data, isLoading } = useGetMenuItemsQuery(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const searchValue = useSelector((state: RootState) =>state.menuItemStore.search);

/*  // Filter menu items based on search value
  const handleFilters = (search: string) => {
    if (!data || !data.result) return [];
    if (!search) return data.result;
    return data.result.filter((item: menuItemModel) =>
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
    );
  };*/

  useEffect(() =>{
    if(data && data.result){
      const tempMenuArray = handleFilters(selectedCategory, searchValue);
      setMenuItems(tempMenuArray);
      const tempCategoryList = ["All"];
      data.result.forEach((item : menuItemModel) =>{
        if(tempCategoryList.indexOf(item.category)== -1){
          tempCategoryList.push(item.category);
        }
      })
      setCategoryList(tempCategoryList);
    }
  }, [searchValue])

  useEffect(()=>{
    if(!isLoading && data && data.result){
      dispatch(setMenuItem(data.result));
      setMenuItems(data.result) 
     }
  }, [isLoading, data]);

  const handleCategoryClick = (i: number) =>{
      const buttons = document.querySelectorAll(".custom-buttons")
      let localCategory;
      buttons.forEach((button, index)=>{
        if(index === i){
          button.classList.add("active");
           if(index === 0){
            localCategory = "All"
        }
        else{
          localCategory=  categoryList[index];
        }       
        setSelectedCategory(localCategory);
        const tempArray = handleFilters(localCategory, searchValue);
        setMenuItems(tempArray);
      }
      else{
        button.classList.remove("active");
      }
      })
  }

  const handleFilters = (category:string, search:string) =>{
    if (!data || !data.result) return [];
    let tempArray = category === "All" ? [...data.result] : data.result.filter((item:menuItemModel) =>
    item.category.toUpperCase() === category.toUpperCase());
    //search functionality
    if(search){
      const tempSearchMenuItems = [...tempArray];
      tempArray = tempSearchMenuItems.filter((item: menuItemModel) =>
      item.name.toUpperCase().includes(search.toUpperCase())
      );
    }
    return tempArray;
  };

  if(isLoading){
    return <MainLoader/>
  }
  const handleMenuItemDelete = async (id: number) => {
    toast.promise(
      deleteMenuItem(id),
      {
        pending: "Processing your request...",
        success: "Menu Item Deleted Successfully 👌",
        error: "Error encoutnered 🤯",
      },
      {
        theme: "dark",
      }
    );
  };

  return (
    <div className="container row">
      <div className="my-3">
        <ul className="mav w-100 d-flex justify-content-center">
          {categoryList.map((categoryName, index)=>(
               <li className="nav-item" key={index}>
                <button className= {'nav-link p-0 pb-2 custom-buttons fs-5 ${ index === 0 && "active" } '}
                 onClick={() => handleCategoryClick(index)}>
                {categoryName}
                </button>
               </li>
          ))}         
        </ul>
      </div>
      {menuItems.length >0 && 
      menuItems.map((menuItem: menuItemModel, index: number) =>(
        <MenuItemCard menuItem={menuItem} key={index}/>
      ))}
      </div>
     
  );
}

export default MenuItemList;