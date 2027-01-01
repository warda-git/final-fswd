import {configureStore,createSlice} from '@reduxjs/toolkit';
const slice=createSlice({name:'hearing',initialState:{charter:null,analysis:null,hearing:{status:'Closed',version:0,trace:[]},selectedLetter:null},reducers:{setAnalysis:(s,a)=>{s.charter=a.payload.charter;s.analysis=a.payload.analysis},setHearing:(s,a)=>{s.hearing=a.payload},selectLetter:(s,a)=>{s.selectedLetter=a.payload}}});
export const {setAnalysis,setHearing,selectLetter}=slice.actions;export const store=configureStore({reducer:{hearing:slice.reducer}});
