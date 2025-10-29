'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Progress } from '@/components/ui/progress'
import { Shield, Database, AlertTriangle, FileText, CheckCircle } from 'lucide-react'

interface Asset {
  id: string
  name: string
  type: string
  value: {
    confidentiality: number
    integrity: number
    availability: number
    traceability: number
  }
  dependencies: string[]
}

interface Threat {
  id: string
  name: string
  category: string
  probability: number
  impact: number
}

interface Safeguard {
  id: string
  name: string
  type: string
  effectiveness: number
  cost: number
}

export default function MageritApp() {
  const [currentStep, setCurrentStep] = useState(0)
  const [assets, setAssets] = useState<Asset[]>([])
  const [threats, setThreats] = useState<Threat[]>([])
  const [safeguards, setSafeguards] = useState<Safeguard[]>([])
  const [riskAnalysis, setRiskAnalysis] = useState<any>(null)

  const steps = [
    { title: 'Bienvenida', description: 'Análisis de Riesgos MAGERIT v3', icon: Shield },
    { title: 'Inventario de Activos', description: 'Identificar y valorar activos', icon: Database },
    { title: 'Análisis de Amenazas', description: 'Identificar amenazas y evaluar riesgos', icon: AlertTriangle },
    { title: 'Salvaguardas', description: 'Seleccionar medidas de seguridad', icon: Shield },
    { title: 'Informe', description: 'Generar informe final', icon: FileText }
  ]

  const handleNextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handlePreviousStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const addAsset = (asset: Asset) => {
    setAssets([...assets, asset])
  }

  const calculateRisk = () => {
    // Implementación simplificada del cálculo de riesgo según MAGERIT
    const riskMatrix = assets.map(asset => {
      const assetThreats = threats.filter(threat => 
        Math.random() > 0.5 // Simulación de amenazas aplicables
      )
      
      const risks = assetThreats.map(threat => ({
        threat: threat.name,
        riskScore: (asset.value.confidentiality + asset.value.integrity + 
                   asset.value.availability + asset.value.traceability) / 4 * 
                   threat.probability * threat.impact,
        riskLevel: getRiskLevel((asset.value.confidentiality + asset.value.integrity + 
                               asset.value.availability + asset.value.traceability) / 4 * 
                               threat.probability * threat.impact)
      }))
      
      return {
        asset: asset.name,
        risks: risks.sort((a, b) => b.riskScore - a.riskScore)
      }
    })
    
    setRiskAnalysis(riskMatrix)
  }

  const getRiskLevel = (score: number): string => {
    if (score >= 8) return 'Muy Alto'
    if (score >= 6) return 'Alto'
    if (score >= 4) return 'Medio'
    if (score >= 2) return 'Bajo'
    return 'Muy Bajo'
  }

  const getRiskColor = (level: string): string => {
    switch (level) {
      case 'Muy Alto': return 'bg-red-500'
      case 'Alto': return 'bg-orange-500'
      case 'Medio': return 'bg-yellow-500'
      case 'Bajo': return 'bg-green-500'
      default: return 'bg-blue-500'
    }
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return <WelcomeStep onNext={handleNextStep} />
      case 1:
        return <AssetInventoryStep assets={assets} onAddAsset={addAsset} />
      case 2:
        return <ThreatAnalysisStep threats={threats} onThreatsChange={setThreats} />
      case 3:
        return <SafeguardSelectionStep safeguards={safeguards} onSafeguardsChange={setSafeguards} />
      case 4:
        return <ReportStep assets={assets} threats={threats} safeguards={safeguards} riskAnalysis={riskAnalysis} onCalculate={calculateRisk} />
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Sistema de Análisis de Riesgos MAGERIT v3
          </h1>
          <p className="text-lg text-gray-600">
            Metodología de Análisis y Gestión de Riesgos de los Sistemas de Información
          </p>
        </header>

        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <div key={index} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full ${
                  index <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-600'
                }`}>
                  {index < currentStep ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <step.icon className="w-5 h-5" />
                  )}
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-full h-1 mx-2 ${
                    index < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm text-gray-600">
            {steps.map((step, index) => (
              <div key={index} className="text-center max-w-[100px]">
                <div className="font-medium">{step.title}</div>
              </div>
            ))}
          </div>
        </div>

        <Progress value={(currentStep / (steps.length - 1)) * 100} className="mb-8" />

        <main className="bg-white rounded-lg shadow-lg p-6">
          {renderStepContent()}
        </main>

        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={handlePreviousStep}
            disabled={currentStep === 0}
          >
            Anterior
          </Button>
          <Button
            onClick={handleNextStep}
            disabled={currentStep === steps.length - 1}
          >
            Siguiente
          </Button>
        </div>
      </div>
    </div>
  )
}

function WelcomeStep({ onNext }: { onNext: () => void }) {
  return (
    <div className="text-center space-y-6">
      <Shield className="w-16 h-16 text-blue-600 mx-auto" />
      <h2 className="text-2xl font-bold text-gray-900">
        Bienvenido al Sistema de Análisis de Riesgos MAGERIT
      </h2>
      <div className="max-w-2xl mx-auto text-left space-y-4">
        <Card>
          <CardHeader>
            <CardTitle>¿Qué es MAGERIT?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              MAGERIT es la metodología de análisis y gestión de riesgos de los sistemas de información, 
              promovida por el Consejo Superior de Administración Electrónica de España.
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Proceso de Análisis</CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="list-decimal list-inside space-y-2 text-gray-600">
              <li>Inventario y valoración de activos</li>
              <li>Identificación de amenazas</li>
              <li>Cálculo de riesgos potenciales</li>
              <li>Selección de salvaguardas</li>
              <li>Generación de informe final</li>
            </ol>
          </CardContent>
        </Card>
      </div>
      <Button onClick={onNext} size="lg" className="mt-6">
        Comenzar Análisis
      </Button>
    </div>
  )
}

function AssetInventoryStep({ assets, onAddAsset }: { 
  assets: Asset[], 
  onAddAsset: (asset: Asset) => void 
}) {
  const [newAsset, setNewAsset] = useState<Partial<Asset>>({
    name: '',
    type: '',
    value: {
      confidentiality: 5,
      integrity: 5,
      availability: 5,
      traceability: 5
    }
  })

  const handleAddAsset = () => {
    if (newAsset.name && newAsset.type) {
      onAddAsset({
        id: Date.now().toString(),
        name: newAsset.name,
        type: newAsset.type,
        value: newAsset.value!,
        dependencies: []
      })
      setNewAsset({
        name: '',
        type: '',
        value: {
          confidentiality: 5,
          integrity: 5,
          availability: 5,
          traceability: 5
        }
      })
    }
  }

  const assetTypes = [
    'Datos/Información', 'Servicios', 'Software', 'Hardware', 
    'Redes', 'Personal', 'Instalaciones'
  ]

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Inventario de Activos</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Agregar Nuevo Activo</CardTitle>
          <CardDescription>
            Identifique y valore los activos del sistema según las dimensiones de seguridad
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre del Activo
              </label>
              <input
                type="text"
                className="w-full p-2 border border-gray-300 rounded-md"
                value={newAsset.name}
                onChange={(e) => setNewAsset({...newAsset, name: e.target.value})}
                placeholder="Ej: Base de datos de clientes"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tipo de Activo
              </label>
              <select
                className="w-full p-2 border border-gray-300 rounded-md"
                value={newAsset.type}
                onChange={(e) => setNewAsset({...newAsset, type: e.target.value})}
              >
                <option value="">Seleccionar tipo</option>
                {assetTypes.map(type => (
                  <option key={type} value={type}>{type}</option>
                ))}
              </select>
            </div>
          </div>
          
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Valoración (1-10)</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Confidencialidad
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={newAsset.value?.confidentiality}
                  onChange={(e) => setNewAsset({
                    ...newAsset, 
                    value: {...newAsset.value!, confidentiality: parseInt(e.target.value)}
                  })}
                  className="w-full"
                />
                <span className="text-sm text-gray-600">{newAsset.value?.confidentiality}</span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Integridad
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={newAsset.value?.integrity}
                  onChange={(e) => setNewAsset({
                    ...newAsset, 
                    value: {...newAsset.value!, integrity: parseInt(e.target.value)}
                  })}
                  className="w-full"
                />
                <span className="text-sm text-gray-600">{newAsset.value?.integrity}</span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Disponibilidad
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={newAsset.value?.availability}
                  onChange={(e) => setNewAsset({
                    ...newAsset, 
                    value: {...newAsset.value!, availability: parseInt(e.target.value)}
                  })}
                  className="w-full"
                />
                <span className="text-sm text-gray-600">{newAsset.value?.availability}</span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Trazabilidad
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={newAsset.value?.traceability}
                  onChange={(e) => setNewAsset({
                    ...newAsset, 
                    value: {...newAsset.value!, traceability: parseInt(e.target.value)}
                  })}
                  className="w-full"
                />
                <span className="text-sm text-gray-600">{newAsset.value?.traceability}</span>
              </div>
            </div>
          </div>
          
          <Button onClick={handleAddAsset} className="w-full">
            Agregar Activo
          </Button>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {assets.map(asset => (
          <Card key={asset.id}>
            <CardHeader>
              <CardTitle className="text-lg">{asset.name}</CardTitle>
              <CardDescription>{asset.type}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Confidencialidad:</span>
                  <Badge variant="secondary">{asset.value.confidentiality}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Integridad:</span>
                  <Badge variant="secondary">{asset.value.integrity}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Disponibilidad:</span>
                  <Badge variant="secondary">{asset.value.availability}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Trazabilidad:</span>
                  <Badge variant="secondary">{asset.value.traceability}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

function ThreatAnalysisStep({ threats, onThreatsChange }: { 
  threats: Threat[], 
  onThreatsChange: (threats: Threat[]) => void 
}) {
  const [selectedThreats, setSelectedThreats] = useState<string[]>([])

  const mageritThreats = [
    { id: 'N.1', name: 'Fuego', category: 'Desastres naturales' },
    { id: 'N.2', name: 'Daños por agua', category: 'Desastres naturales' },
    { id: 'I.1', name: 'Fuego (industrial)', category: 'Industrial' },
    { id: 'I.5', name: 'Avería física o lógica', category: 'Industrial' },
    { id: 'I.6', name: 'Corte del suministro eléctrico', category: 'Industrial' },
    { id: 'E.1', name: 'Errores de los usuarios', category: 'Errores no intencionados' },
    { id: 'E.20', name: 'Vulnerabilidades de programas', category: 'Errores no intencionados' },
    { id: 'A.5', name: 'Suplantación de identidad', category: 'Ataques intencionados' },
    { id: 'A.11', name: 'Acceso no autorizado', category: 'Ataques intencionados' },
    { id: 'A.14', name: 'Interceptación de información', category: 'Ataques intencionados' },
    { id: 'A.24', name: 'Denegación de servicio', category: 'Ataques intencionados' }
  ]

  const handleThreatToggle = (threatId: string) => {
    const newSelection = selectedThreats.includes(threatId)
      ? selectedThreats.filter(id => id !== threatId)
      : [...selectedThreats, threatId]
    setSelectedThreats(newSelection)
    
    const updatedThreats = mageritThreats
      .filter(threat => newSelection.includes(threat.id))
      .map(threat => ({
        ...threat,
        probability: Math.floor(Math.random() * 10) + 1,
        impact: Math.floor(Math.random() * 10) + 1
      }))
    
    onThreatsChange(updatedThreats)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Análisis de Amenazas</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Selección de Amenazas</CardTitle>
          <CardDescription>
            Seleccione las amenazas aplicables según el catálogo MAGERIT v3
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mageritThreats.map(threat => (
              <div key={threat.id} className="border rounded-lg p-3">
                <div className="flex items-start space-x-3">
                  <input
                    type="checkbox"
                    id={threat.id}
                    checked={selectedThreats.includes(threat.id)}
                    onChange={() => handleThreatToggle(threat.id)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <label htmlFor={threat.id} className="font-medium text-gray-900 cursor-pointer">
                      {threat.name}
                    </label>
                    <p className="text-sm text-gray-600">{threat.category}</p>
                    <p className="text-xs text-gray-500 mt-1">ID: {threat.id}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {threats.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Amenazas Seleccionadas</CardTitle>
            <CardDescription>
              Amenazas que serán consideradas en el análisis de riesgos
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {threats.map(threat => (
                <div key={threat.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <h4 className="font-medium">{threat.name}</h4>
                    <p className="text-sm text-gray-600">{threat.category}</p>
                  </div>
                  <div className="flex space-x-4">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Probabilidad</p>
                      <Badge variant="outline">{threat.probability}/10</Badge>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Impacto</p>
                      <Badge variant="outline">{threat.impact}/10</Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function SafeguardSelectionStep({ safeguards, onSafeguardsChange }: { 
  safeguards: Safeguard[], 
  onSafeguardsChange: (safeguards: Safeguard[]) => void 
}) {
  const [selectedSafeguards, setSelectedSafeguards] = useState<string[]>([])

  const mageritSafeguards = [
    { id: 'OP.PL.1', name: 'Planificación de seguridad', type: 'Organizativa', cost: 3 },
    { id: 'OP.POL.1', name: 'Política de seguridad', type: 'Organizativa', cost: 2 },
    { id: 'OP.PERS.1', name: 'Formación del personal', type: 'Organizativa', cost: 5 },
    { id: 'TEC.ACC.1', name: 'Control de acceso', type: 'Técnica', cost: 6 },
    { id: 'TEC.CRYPT.1', name: 'Cifrado de datos', type: 'Técnica', cost: 7 },
    { id: 'TEC.BACKUP.1', name: 'Copias de seguridad', type: 'Técnica', cost: 4 },
    { id: 'TEC.FIREWALL.1', name: 'Firewall', type: 'Técnica', cost: 6 },
    { id: 'TEC.IDS.1', name: 'Sistema de detección de intrusos', type: 'Técnica', cost: 8 },
    { id: 'FIS.SEC.1', name: 'Seguridad física', type: 'Física', cost: 5 },
    { id: 'FIS.ACCESS.1', name: 'Control de acceso físico', type: 'Física', cost: 6 }
  ]

  const handleSafeguardToggle = (safeguardId: string) => {
    const newSelection = selectedSafeguards.includes(safeguardId)
      ? selectedSafeguards.filter(id => id !== safeguardId)
      : [...selectedSafeguards, safeguardId]
    setSelectedSafeguards(newSelection)
    
    const updatedSafeguards = mageritSafeguards
      .filter(safeguard => newSelection.includes(safeguard.id))
      .map(safeguard => ({
        ...safeguard,
        effectiveness: Math.floor(Math.random() * 5) + 5
      }))
    
    onSafeguardsChange(updatedSafeguards)
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Selección de Salvaguardas</h2>
      
      <Card>
        <CardHeader>
          <CardTitle>Catálogo de Salvaguardas MAGERIT</CardTitle>
          <CardDescription>
            Seleccione las medidas de seguridad apropiadas para mitigar los riesgos identificados
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">Todas</TabsTrigger>
              <TabsTrigger value="organizativas">Organizativas</TabsTrigger>
              <TabsTrigger value="tecnicas">Técnicas</TabsTrigger>
              <TabsTrigger value="fisicas">Físicas</TabsTrigger>
            </TabsList>
            
            <TabsContent value="all" className="space-y-3">
              {mageritSafeguards.map(safeguard => (
                <SafeguardCard
                  key={safeguard.id}
                  safeguard={safeguard}
                  isSelected={selectedSafeguards.includes(safeguard.id)}
                  onToggle={() => handleSafeguardToggle(safeguard.id)}
                />
              ))}
            </TabsContent>
            
            <TabsContent value="organizativas" className="space-y-3">
              {mageritSafeguards
                .filter(s => s.type === 'Organizativa')
                .map(safeguard => (
                  <SafeguardCard
                    key={safeguard.id}
                    safeguard={safeguard}
                    isSelected={selectedSafeguards.includes(safeguard.id)}
                    onToggle={() => handleSafeguardToggle(safeguard.id)}
                  />
                ))}
            </TabsContent>
            
            <TabsContent value="tecnicas" className="space-y-3">
              {mageritSafeguards
                .filter(s => s.type === 'Técnica')
                .map(safeguard => (
                  <SafeguardCard
                    key={safeguard.id}
                    safeguard={safeguard}
                    isSelected={selectedSafeguards.includes(safeguard.id)}
                    onToggle={() => handleSafeguardToggle(safeguard.id)}
                  />
                ))}
            </TabsContent>
            
            <TabsContent value="fisicas" className="space-y-3">
              {mageritSafeguards
                .filter(s => s.type === 'Física')
                .map(safeguard => (
                  <SafeguardCard
                    key={safeguard.id}
                    safeguard={safeguard}
                    isSelected={selectedSafeguards.includes(safeguard.id)}
                    onToggle={() => handleSafeguardToggle(safeguard.id)}
                  />
                ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  )
}

function SafeguardCard({ safeguard, isSelected, onToggle }: {
  safeguard: any,
  isSelected: boolean,
  onToggle: () => void
}) {
  const getCostColor = (cost: number): string => {
    if (cost <= 3) return 'text-green-600'
    if (cost <= 6) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getCostLabel = (cost: number): string => {
    if (cost <= 3) return 'Bajo'
    if (cost <= 6) return 'Medio'
    return 'Alto'
  }

  return (
    <div className={`border rounded-lg p-4 ${isSelected ? 'border-blue-500 bg-blue-50' : 'border-gray-200'}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggle}
            className="mt-1"
          />
          <div>
            <h4 className="font-medium text-gray-900">{safeguard.name}</h4>
            <p className="text-sm text-gray-600">Tipo: {safeguard.type}</p>
            <p className="text-xs text-gray-500 mt-1">ID: {safeguard.id}</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Coste</p>
          <p className={`font-medium ${getCostColor(safeguard.cost)}`}>
            {getCostLabel(safeguard.cost)}
          </p>
        </div>
      </div>
    </div>
  )
}

function ReportStep({ assets, threats, safeguards, riskAnalysis, onCalculate }: {
  assets: Asset[],
  threats: Threat[],
  safeguards: Safeguard[],
  riskAnalysis: any,
  onCalculate: () => void
}) {
  const [xmlGenerated, setXmlGenerated] = useState(false)

  const generateXML = () => {
    onCalculate()
    setXmlGenerated(true)
  }

  const downloadXML = () => {
    const xmlContent = generateMageritXML()
    const blob = new Blob([xmlContent], { type: 'text/xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'magerit_analysis.xml'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  const generateMageritXML = (): string => {
    return `<?xml version="1.0" encoding="UTF-8"?>
<magerit-analysis version="3.0" date="${new Date().toISOString()}">
  <assets>
    ${assets.map(asset => `
    <asset id="${asset.id}" type="${asset.type}">
      <name>${asset.name}</name>
      <valuation>
        <confidentiality>${asset.value.confidentiality}</confidentiality>
        <integrity>${asset.value.integrity}</integrity>
        <availability>${asset.value.availability}</availability>
        <traceability>${asset.value.traceability}</traceability>
      </valuation>
    </asset>`).join('')}
  </assets>
  
  <threats>
    ${threats.map(threat => `
    <threat id="${threat.id}" category="${threat.category}">
      <name>${threat.name}</name>
      <probability>${threat.probability}</probability>
      <impact>${threat.impact}</impact>
    </threat>`).join('')}
  </threats>
  
  <safeguards>
    ${safeguards.map(safeguard => `
    <safeguard id="${safeguard.id}" type="${safeguard.type}">
      <name>${safeguard.name}</name>
      <effectiveness>${safeguard.effectiveness}</effectiveness>
      <cost>${safeguard.cost}</cost>
    </safeguard>`).join('')}
  </safeguards>
  
  <risk-analysis>
    ${riskAnalysis?.map((analysis: any) => `
    <asset-risk asset="${analysis.asset}">
      ${analysis.risks.map((risk: any) => `
      <risk>
        <threat>${risk.threat}</threat>
        <score>${risk.riskScore.toFixed(2)}</score>
        <level>${risk.riskLevel}</level>
      </risk>`).join('')}
    </asset-risk>`).join('')}
  </risk-analysis>
</magerit-analysis>`
  }

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-900">Informe Final</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">{assets.length}</div>
            <p className="text-sm text-gray-600">Activos Analizados</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-orange-600">{threats.length}</div>
            <p className="text-sm text-gray-600">Amenazas Identificadas</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">{safeguards.length}</div>
            <p className="text-sm text-gray-600">Salvaguardas Seleccionadas</p>
          </CardContent>
        </Card>
      </div>

      {!xmlGenerated ? (
        <Card>
          <CardHeader>
            <CardTitle>Generar Análisis de Riesgos</CardTitle>
            <CardDescription>
              Procesará los datos según la metodología MAGERIT para generar el informe final
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={generateXML} size="lg" className="w-full">
              Generar Informe de Riesgos
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Análisis de Riesgos Generado</CardTitle>
              <CardDescription>
                Resultados del análisis según metodología MAGERIT v3
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {riskAnalysis?.map((analysis: any, index: number) => (
                  <div key={index} className="border rounded-lg p-4">
                    <h4 className="font-medium text-lg mb-3">{analysis.asset}</h4>
                    <div className="space-y-2">
                      {analysis.risks.slice(0, 3).map((risk: any, riskIndex: number) => (
                        <div key={riskIndex} className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{risk.threat}</span>
                          <div className="flex items-center space-x-2">
                            <Badge variant={
                              risk.riskLevel === 'Muy Alto' ? 'destructive' :
                              risk.riskLevel === 'Alto' ? 'destructive' :
                              risk.riskLevel === 'Medio' ? 'default' :
                              'secondary'
                            }>
                              {risk.riskLevel}
                            </Badge>
                            <span className="text-sm font-medium">
                              {risk.riskScore.toFixed(2)}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Exportar Informe</CardTitle>
              <CardDescription>
                Descargue el análisis en formato XML compatible con MAGERIT
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex space-x-4">
                <Button onClick={downloadXML} className="flex-1">
                  Descargar XML
                </Button>
                <Button variant="outline" className="flex-1">
                  Generar PDF
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Resumen Ejecutivo</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="prose prose-sm max-w-none">
                <p>
                  Se ha completado el análisis de riesgos según la metodología MAGERIT v3. 
                  El sistema ha identificado <strong>{assets.length}</strong> activos críticos, 
                  <strong>{threats.length}</strong> amenazas potenciales y recomendado 
                  <strong>{safeguards.length}</strong> salvaguardas para mitigar los riesgos.
                </p>
                <p>
                  El nivel de riesgo general del sistema se considera{' '}
                  <strong>
                    {riskAnalysis && riskAnalysis.some((a: any) => 
                      a.risks.some((r: any) => r.riskLevel === 'Muy Alto' || r.riskLevel === 'Alto')
                    ) ? 'ALTO' : 'MODERADO'}
                  </strong>, 
                  requiriendo atención inmediata en las áreas identificadas.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}