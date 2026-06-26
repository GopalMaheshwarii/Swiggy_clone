import { createSlice} from "@reduxjs/toolkit";

const slicer3 = createSlice({
  name: "cartslice",
  initialState: {
    data: {}, //{id: {count, name, price, imageId}}
    totalcount:0,
  },
  reducers: {
     Increase:(state,action)=>{
        const {id, name, price, imageId}=action.payload;
        if(!state.data[id]){
            state.data[id]={count:1, name, price, imageId};
        }
        else {
            state.data[id].count +=1;
        }
        
        state.totalcount +=1;
     },
     Decrease:(state,action)=>{
        const id=action.payload;
        if(state.data[id] && state.data[id].count>0){
            state.data[id].count -=1;
            state.totalcount -=1;

            if(state.data[id].count===0) {
                delete state.data[id];
            }
        }
        
     },
  },
});
export const {Increase,Decrease} = slicer3.actions;
export default slicer3.reducer;
