'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { aiChatSupport, AiChatSupportInput } from '@/ai/flows/ai-chat-support';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSend = async () => {
    if (input.trim() === '') return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const chatInput: AiChatSupportInput = { query: input };
      const result = await aiChatSupport(chatInput);
      const assistantMessage: Message = { role: 'assistant', content: result.response };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = { role: 'assistant', content: "Žao mi je, imam problema sa povezivanjem. Molimo pokušajte ponovo kasnije." };
      setMessages((prev) => [...prev, errorMessage]);
      console.error('AI Chat Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50">
        <Button size="icon" className="rounded-full h-14 w-14 md:h-16 md:w-16 shadow-lg" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-7 w-7 md:h-8 md:w-8" /> : <Bot className="h-7 w-7 md:h-8 md:w-8" />}
        </Button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="fixed bottom-20 right-4 md:bottom-24 md:right-6 z-50 w-[calc(100vw-2rem)] max-w-[350px]"
          >
            <Card className="h-[500px] flex flex-col shadow-2xl">
              <CardHeader className="flex-row items-center gap-3">
                <Avatar>
                  <AvatarFallback><Bot/></AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle>AI Podrška</CardTitle>
                    <p className="text-sm text-muted-foreground">Kako vam mogu pomoći danas?</p>
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-0">
                <ScrollArea className="h-full p-4">
                  <div className="space-y-4">
                    {messages.map((message, index) => (
                      <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                        {message.role === 'assistant' && <Avatar><AvatarFallback><Bot/></AvatarFallback></Avatar>}
                        <div className={`rounded-lg p-3 max-w-[80%] ${message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                          <p className="text-sm">{message.content}</p>
                        </div>
                         {message.role === 'user' && <Avatar><AvatarFallback><User/></AvatarFallback></Avatar>}
                      </div>
                    ))}
                    {isLoading && (
                        <div className="flex items-start gap-3">
                            <Avatar><AvatarFallback><Bot/></AvatarFallback></Avatar>
                            <div className="rounded-lg p-3 bg-muted">
                                <div className="flex gap-1.5 items-center">
                                    <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="h-2 w-2 rounded-full bg-slate-400 animate-bounce"></span>
                                </div>
                            </div>
                        </div>
                    )}
                  </div>
                </ScrollArea>
              </CardContent>
              <CardFooter className="p-4">
                <div className="flex w-full items-center space-x-2">
                  <Input
                    type="text"
                    placeholder="Pitajte o našim uslugama..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    disabled={isLoading}
                  />
                  <Button type="submit" onClick={handleSend} disabled={isLoading} size="icon">
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardFooter>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
