"use client"
import { DietData } from "@/@types/diet-data.type";
import { DietForm } from "./_components/diet-form";
import { DietGenerator } from "./_components/diet-generator";
import { useState } from "react";

export default function Home() {

    const [data, setData] = useState<DietData | null>(null)

    function handleSubmit(useData: DietData){
        setData(useData)        
    }

    return (
        <> 
            {!data ? (
                <DietForm onSubmit={handleSubmit} />
            ):
            (
                <DietGenerator data={data} />
            )}
        </>
        
    );
}
