import { Button } from '@/components/ui/button'

export default function App() {
  return (
   
      <div className="text-center space-y-6">
        
        <h1 className="text-5xl font-bold text-white">
          Welcome to My Pro Tailwind{" "}
          <span className="text-green-400">ishlayapti!</span>
        </h1>

        <p className="text-gray-400">
          endi shadcn/ui ornatamiz
        </p>

        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg">
          Normal Button
        </button>

        <div className="flex gap-3 justify-center">
          <Button>ishlayapti</Button>
          <Button variant="outline">zor</Button>
          <Button variant="destructive">shadcn</Button>
        </div>

      
    </div>
  )
}