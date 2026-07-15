"use client";

import {
    createContext,
    useContext,
    useState,
    ReactNode
} from "react";

import { ModalType } from "@/components/modal/types";

type Context = {
  modal: ModalType;
  open: (modal: ModalType) => void;
  close: () => void;
};

const ModalContext = createContext<Context>({

    modal: null,

    open: () => {},

    close: () => {}

});

export function ModalProvider({

    children

}:{

    children:ReactNode

}){

    const [modal,setModal]=useState<ModalType>(null);

    return(

        <ModalContext.Provider

        value={{

            modal,

            open:setModal,

            close:()=>setModal(null)

        }}

        >

            {children}

        </ModalContext.Provider>

    )

}

export function useModal(){

    return useContext(ModalContext);

}

