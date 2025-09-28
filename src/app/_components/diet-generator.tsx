"use client"
import { DietData } from "@/@types/diet-data.type"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Loader, Sparkles } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import ReactMarkdown from "react-markdown"

export function DietGenerator({ data }: {data: DietData}){

  const [output, setOutput] = useState("")
  const [isStreaming, setIsStreaming] = useState(false)

  const controllerRef = useRef<AbortController | null>(null)

  async function startStreaming(){

    const controller = new AbortController()
    controllerRef.current = controller

    setOutput("")
    setIsStreaming(true)

    try{
      const response = await fetch("http://localhost:3333/plan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: data.name,
          age: data.age,
          height_cm: data.height_cm,
          weight_kg: data.weight_kg,
          sex: data.sex,
          activity_level: data.activity_level,
          objective: data.objective,
        }),

        // PERMITE CONCELAR A REQ A QUALQUER MOMENTO
        signal: controller.signal
      })

      const reader = response.body?.getReader()
      const decoder = new TextDecoder("utf-8")

      while(true){

        const {done, value} = await reader!.read()
        
        if(done){
            break
        }

        setOutput(prev => prev + decoder.decode(value) )
      }

    }catch(err: any){
      
      if(err.name === "AbortError"){
        console.log("REQUEST CANCELADA")
        return
      }

      console.log(err)

    }finally{
      setIsStreaming(false)
      controllerRef.current = null
    }
  }

  async function handleGenerate(){

    if(isStreaming){
      controllerRef.current?.abort()
      setIsStreaming(false)
      return
    }

    await startStreaming()

  }

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [output]); 

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4" >
      <Card className="w-full max-w-4xl p-4 md:p-6" >

        <div className="flex justify-center gap-4" >
          <Button 
            className="cursor-pointer gap-2" 
            size="lg" 
            onClick={handleGenerate}
            >
           
            {isStreaming ? <Loader className="animate-spin" /> : <Sparkles className="w-6 h-6" />}
            {isStreaming ? "Parar dieta":"Gerar dieta"}
          </Button>
        </div>

        {output && (
          <div ref={scrollRef} className="bg-card rounded-lg p-6 border border-border max-h-[500px] overflow-y-auto" >
            <div className="prose prose-sm max-w-none" >
              <ReactMarkdown
                components={{
                  h2: ({ node, ...props }) => (
                    <h2
                      className="text-xl font-bold text-green-500 my-1"
                      {...props}
                    />
                  ),
                  h1: ({ node, ...props }) => (
                    <h1
                      className="text-2xl font-bold text-zinc-900 mb-1"
                      {...props}
                    />
                  ),
                }}
              >
                {output}
              </ReactMarkdown>
            </div>
          </div>
        )}
        
      </Card>  
    </div>
  )
}