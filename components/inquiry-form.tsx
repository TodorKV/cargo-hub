"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export function InquiryForm() {
  const [formData, setFormData] = useState({
    transportType: "",
    cargoType: "",
    loadingCountry: "",
    loadingPostalCode: "",
    unloadingCountry: "",
    unloadingPostalCode: "",
    deadline: "",
    description: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    // Here you would typically send the data to your backend
    alert("Благодарим за запитването! Ще се свържем с вас скоро.")
  }

  return (
    <section id="inquiry" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle className="text-3xl text-center">Изпратете запитване</CardTitle>
              <CardDescription className="text-center text-base">
                Попълнете формата и ние ще се свържем с вас възможно най-скоро
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="transportType">Тип транспорт *</Label>
                    <Select
                      value={formData.transportType}
                      onValueChange={(value) => setFormData({ ...formData, transportType: value })}
                      required
                    >
                      <SelectTrigger id="transportType">
                        <SelectValue placeholder="Изберете тип" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="regular">Регулярен</SelectItem>
                        <SelectItem value="one-time">Еднократен</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cargoType">Вид товар *</Label>
                    <Select
                      value={formData.cargoType}
                      onValueChange={(value) => setFormData({ ...formData, cargoType: value })}
                      required
                    >
                      <SelectTrigger id="cargoType">
                        <SelectValue placeholder="Изберете вид" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ftl">Цял товар (FTL)</SelectItem>
                        <SelectItem value="ltl">Групаж (LTL)</SelectItem>
                        <SelectItem value="oversized">Извънгабаритен</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Товарен пункт</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="loadingCountry">Държава *</Label>
                      <Input
                        id="loadingCountry"
                        value={formData.loadingCountry}
                        onChange={(e) => setFormData({ ...formData, loadingCountry: e.target.value })}
                        placeholder="Напр. България"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="loadingPostalCode">Пощенски код</Label>
                      <Input
                        id="loadingPostalCode"
                        value={formData.loadingPostalCode}
                        onChange={(e) => setFormData({ ...formData, loadingPostalCode: e.target.value })}
                        placeholder="Незадължително"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold text-lg">Разтоварен пункт</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="unloadingCountry">Държава *</Label>
                      <Input
                        id="unloadingCountry"
                        value={formData.unloadingCountry}
                        onChange={(e) => setFormData({ ...formData, unloadingCountry: e.target.value })}
                        placeholder="Напр. Германия"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="unloadingPostalCode">Пощенски код</Label>
                      <Input
                        id="unloadingPostalCode"
                        value={formData.unloadingPostalCode}
                        onChange={(e) => setFormData({ ...formData, unloadingPostalCode: e.target.value })}
                        placeholder="Незадължително"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="deadline">Срок</Label>
                  <Input
                    id="deadline"
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description">Описание на товара и допълнения *</Label>
                  <Textarea
                    id="description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Моля, опишете товара, специални изисквания и друга важна информация..."
                    rows={5}
                    required
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  Изпрати запитване
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
