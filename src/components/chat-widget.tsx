'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, X, Send, User, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { aiChatSupport, AiChatSupportInput } from '@/ai/flows/ai-chat-support';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

const ChatBubble = ({ message }: { message: Message }) => {
  const isUser = message.role === 'user';
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={cn('flex items-end gap-2', isUser ? 'justify-end' : 'justify-start')}
    >
      {!isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-[80%] rounded-2xl px-4 py-3 text-sm shadow-md',
          isUser
            ? 'rounded-br-none bg-primary text-primary-foreground'
            : 'rounded-bl-none bg-muted'
        )}
      >
        {message.content}
      </div>
      {isUser && (
        <Avatar className="h-8 w-8">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </motion.div>
  );
};


export default function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
       setMessages([{ role: 'assistant', content: 'Pozdrav! Ja sam AI asistent Medicus Studija. Kako vam mogu pomoći danas u vezi sa našim uslugama web dizajna?' }]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages, isLoading]);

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
        <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
            <Button size="icon" className="rounded-full h-16 w-16 shadow-2xl" onClick={() => setIsOpen(!isOpen)}>
            <AnimatePresence>
                {isOpen ? (
                <motion.div key="x" initial={{ rotate: -90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} exit={{ rotate: 90, scale: 0 }}>
                    <X className="h-8 w-8" />
                </motion.div>
                ) : (
                <motion.div key="bot" initial={{ rotate: 90, scale: 0 }} animate={{ rotate: 0, scale: 1 }} exit={{ rotate: -90, scale: 0 }}>
                    <MessageSquare className="h-8 w-8" />
                </motion.div>
                )}
            </AnimatePresence>
            </Button>
        </motion.div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="fixed bottom-24 right-4 md:right-6 z-50 w-[calc(100vw-2rem)] max-w-sm"
          >
            <Card className="h-[60vh] max-h-[700px] flex flex-col shadow-2xl rounded-2xl overflow-hidden">
              <CardHeader className="bg-background/80 backdrop-blur-sm border-b">
                <div className="flex items-center gap-3">
                    <Avatar className="border-2 border-primary/50">
                        <AvatarFallback className="bg-transparent"><Bot className="text-primary"/></AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-bold text-lg">AI Podrška</h3>
                        <p className="text-sm text-muted-foreground">Online</p>
                    </div>
                </div>
              </CardHeader>
              <CardContent className="flex-grow p-0 overflow-hidden">
                 <ScrollArea className="h-full" ref={scrollAreaRef}>
                    <div className="p-4 space-y-5">
                        <AnimatePresence>
                        {messages.map((message, index) => (
                            <ChatBubble key={index} message={message} />
                        ))}
                        </AnimatePresence>
                        {isLoading && (
                            <div className="flex items-end gap-2">
                                <Avatar className="h-8 w-8"><AvatarFallback><Bot className="h-5 w-5"/></AvatarFallback></Avatar>
                                <div className="rounded-2xl rounded-bl-none px-4 py-3 bg-muted shadow-md">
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
              <CardFooter className="p-3 border-t bg-background/80 backdrop-blur-sm">
                <div className="flex w-full items-center space-x-2">
                  <Input
                    type="text"
                    placeholder="Postavite pitanje..."
                    className="flex-1 bg-transparent border-0 focus-visible:ring-0 focus-visible:ring-offset-0"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && !isLoading && handleSend()}
                    disabled={isLoading}
                  />
                  <Button type="submit" onClick={handleSend} disabled={isLoading} size="icon" className="rounded-full">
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
