// Import configureStore() API from redux toolkit
// default import
// empty redux store
// export it
// configure store >> object of slices >> named reducer >> object of sliceName

import { configureStore } from "@reduxjs/toolkit";

const store = configureStore({
    reducer:{
        counter:counterSlice
    }
})
export default store