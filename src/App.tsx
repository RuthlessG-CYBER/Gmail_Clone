import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Textarea } from "@/components/ui/textarea"
import {
  Menu, CircleUserRound, Settings, Pencil, Inbox, Star, Send, Trash,
  File, ShieldAlert, BadgeInfo, Grid3x3, Search, X
} from "lucide-react"

function App() {
  const [mails, setMails] = useState<{ id: number; to: string; subject: string; message: string }[]>([])

  const handleSend = () => {
    const to = (document.getElementById("to") as HTMLInputElement).value
    const subject = (document.getElementById("subject") as HTMLInputElement).value
    const message = (document.getElementById("message") as HTMLTextAreaElement).value

    if (!to || !subject || !message) {
      alert("Please fill out all fields before sending!")
      return
    }

    const newMail = { id: Date.now(), to, subject, message }
    setMails([newMail, ...mails])
    alert("Mail sent!")

      ; (document.getElementById("to") as HTMLInputElement).value = ""
      ; (document.getElementById("subject") as HTMLInputElement).value = ""
      ; (document.getElementById("message") as HTMLTextAreaElement).value = ""
  }

  const handleDelete = (id: number) => {
    setMails(mails.filter((mail) => mail.id !== id))
  }

  return (
    <div className="w-screen h-screen bg-white flex text-black text-3xl">


      {/* Sidebar */}
      <div className="w-64 flex flex-col items-start bg-gray-100 p-6">
        <div className="flex items-center gap-5 mb-4">
          <Menu />
          <h1 className="text-3xl font-semibold">Gmail</h1>
        </div>
        {/* Compose button */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button className="h-15 w-35 rounded-2xl bg-blue-300 text-black hover:bg-blue-400 flex items-center gap-2">
              <Pencil /> Compose
            </Button>
          </AlertDialogTrigger>

          <AlertDialogContent className="max-w-lg">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-xl font-semibold">Compose Mail</AlertDialogTitle>
              <AlertDialogDescription>
                Fill out the details below to send your email.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <div className="flex flex-col gap-3 mt-4">
              <Input id="to" placeholder="To" />
              <Input id="subject" placeholder="Subject" />
              <Textarea id="message" placeholder="Write your message..." className="h-32 resize-none" />
            </div>
            <AlertDialogFooter className="mt-4">
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleSend}>Send</AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* Sidebar buttons */}
        <div className="mt-5">
          <div className="flex flex-col gap-2">
            <Button className="h-10 w-52 bg-gray-200 text-black hover:bg-gray-300">
              <Inbox /> Inbox</Button>
            <Button className="h-10 w-52 bg-gray-200 text-black hover:bg-gray-300">
              <Star /> Starred</Button>
            <Button className="h-10 w-52 bg-gray-200 text-black hover:bg-gray-300">
              <Send /> Sent</Button>
            <Button className="h-10 w-52 bg-gray-200 text-black hover:bg-gray-300">
              <File /> Drafts</Button>
            <Button className="h-10 w-52 bg-gray-200 text-black hover:bg-gray-300">
              <ShieldAlert /> Spam</Button>
            <Button className="h-10 w-52 bg-gray-200 text-black hover:bg-gray-300">
              <Trash /> Trash</Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 p-6 flex flex-col">

        <div className="flex flex-row gap-3 items-start justify-between mb-6">
          <div className="flex flex-row items-center gap-2">
            <Input className="w-lg" placeholder="Search mail" />
            <Button>
              <Search />
              Search</Button>
          </div>
          <div className="flex flex-row items-center gap-3">
            <Grid3x3 className="h-8 w-8 hover:cursor-pointer" />
            <BadgeInfo className="h-8 w-8 hover:cursor-pointer" />
            <Settings className="h-8 w-8 hover:cursor-pointer" />
            <CircleUserRound className="h-8 w-8 hover:cursor-pointer" />
          </div>
        </div>

        {/* Mail list */}
        <div className="flex flex-col gap-4 overflow-y-auto p-4 bg-gray-50 rounded-lg">
          {mails.length === 0 ? (
            <p className="text-gray-400 text-xl text-center">No messages sent yet.</p>
          ) : (
            mails.map((mail) => (
              <Card
                key={mail.id}
                className="relative p-4 bg-blue-50 border border-blue-200 h-24 flex flex-col justify-center overflow-hidden"
              >
                {/* Delete button */}
                <button
                  onClick={() => handleDelete(mail.id)}
                  className="absolute top-2 right-3 text-red-500 hover:text-red-700"
                >
                  <X className="w-5 h-5" />
                </button>
                {/*  */}
                <CardContent className="text-sm flex flex-col justify-center gap-1 pr-8">

                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-blue-700">To:</span>
                    <span className="truncate">{mail.to}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-blue-700">Subject:</span>
                    <span className="truncate">{mail.subject}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-blue-700">Msg:</span>
                    <span className="line-clamp-1">{mail.message}</span>
                  </div>

                </CardContent>
              </Card>

            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default App
