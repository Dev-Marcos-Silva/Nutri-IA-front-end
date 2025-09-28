"use client"
import { z } from "zod/v4"
import { Card } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Utensils } from "lucide-react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const schemaPlanRequest = z.object({
    name: z.string().min(2, "O nome é obrigatório"),
    age: z.number().positive().int(),
    height_cm: z.number().positive(),
    weight_kg: z.number().positive(),
    sex: z.enum(["masculino", "feminino"], {error: "Selecione o sexo"}),
    activity_level: z.enum(["sedentario", "2x_semana", "4x_semana"], {error: "Selecione o nível de atividade"}),
    objective: z.enum(["perda_de_peso", "hipertrofia", "manter_massa_muscular"], {error: "Selecione o objetivo"}),
})

export type SchemaPlanFormRequest = z.infer<typeof schemaPlanRequest>

interface DietFormProps {
  onSubmit: (data: SchemaPlanFormRequest) => void
}

export function DietForm({ onSubmit }: DietFormProps){

  const form = useForm<SchemaPlanFormRequest>({
    resolver: zodResolver(schemaPlanRequest),
    defaultValues: {
      name: "",
      age: undefined,
      height_cm: undefined,
      weight_kg: undefined,
      sex: undefined,
      activity_level: undefined,
      objective: undefined,
    }})

  return (
    <div className="min-h-screen flex items-center justify-center p-4" >
      <Card className="w-full max-w-2xl" >
        <div className="p-8" >

          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-4 mx-auto" >
              <Utensils className="w-14 h-14 text-green-500"/>
            </div>

            <h1 className="text-3xl font-bold text-green-500 mb-2" >Calcular sua Dieta</h1>
          </div>

          <Form {...form} >
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6"
            >
              <div className="space-y-4" >
                <h3 className="text-lg font-semibold text-gray-900 flex items-center" >Dados pessoais</h3>
              </div>

              {/* CAMPOS NOME E IDADE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" >

                <FormField
                  control={form.control}
                  name="name"
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Nome</FormLabel>
                      <FormControl>
                        <Input
                          {...field}
                          placeholder="Digite seu nome..." 
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="age"
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Idade</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="any"
                          {...form.register("age", {
                            setValueAs: (v) => v === ""? undefined: Number(v)
                          })}
                          placeholder="EX: 28" 
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
               
              </div>

              {/* CAMPOS PESO, SEXO E ALTURA*/}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4" >
              
                <FormField
                  control={form.control}
                  name="weight_kg"
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Peso em kg</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="any"
                          {...form.register("weight_kg", {
                            setValueAs: (v) => v === ""? undefined: parseFloat(v)
                          })}
                          placeholder="EX: 64.5" 
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="height_cm"
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Altura em cm</FormLabel>
                      <FormControl>
                        <Input
                          type="number"
                          step="any"
                          {...form.register("height_cm", {
                            setValueAs: (v) => v === ""? undefined: parseFloat(v)
                          })}
                          placeholder="EX: 1.75" 
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                 <FormField
                  control={form.control}
                  name="sex"
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Sexo</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                            <SelectTrigger className="w-full" >
                                <SelectValue placeholder="Selecione o sexo"/>
                            </SelectTrigger>
                        </FormControl>

                        <SelectContent>
                            <SelectItem value="masculino" >Masculino</SelectItem>
                            <SelectItem value="feminino" >Feminino</SelectItem>
                        </SelectContent>

                      </Select>
                    </FormItem>
                  )}
                />
               
              </div>
            
              {/* CAMPOS NIVEL_ATIVIDADE E OBJETIVO*/}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4" >

                <FormField
                  control={form.control}
                  name="activity_level"
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Nivel de atividade</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                            <SelectTrigger className="w-full" >
                                <SelectValue placeholder="Selecione o nivel"/>
                            </SelectTrigger>
                        </FormControl>

                        <SelectContent>
                            <SelectItem value="sedentario" >Sedentário</SelectItem>
                            <SelectItem value="2x_semana" >2 por semana</SelectItem>
                            <SelectItem value="4x_semana" >4 por semana</SelectItem>
                        </SelectContent>

                      </Select>
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="objective"
                  render={({field}) => (
                    <FormItem>
                      <FormLabel>Objetivo</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                            <SelectTrigger className="w-full" >
                                <SelectValue placeholder="Selecione o seu objetivo"/>
                            </SelectTrigger>
                        </FormControl>

                        <SelectContent>
                            <SelectItem value="perda_de_peso" >Perda de peso</SelectItem>
                            <SelectItem value="hipertrofia" >Hipertrofia</SelectItem>
                            <SelectItem value="manter_massa_muscular" >Manter massa muscular</SelectItem>
                        </SelectContent>

                      </Select>
                    </FormItem>
                  )}
                />
               
              </div>

              <Button className="w-full mt-4 hover:opacity-90 cursor-pointer" >
                Gerar minha dieta
              </Button>

            </form>
          </Form>

        </div>
      </Card>
    </div>
  )
}