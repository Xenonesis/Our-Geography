'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { CheckCircle, XCircle, Trophy, Clock, Star } from 'lucide-react'

interface Question {
  id: string
  question: string
  options: string[]
  correctAnswer: number
  explanation: string
  difficulty: 'easy' | 'medium' | 'hard'
  category: string
}

const quizQuestions: Question[] = [
  {
    id: '1',
    question: 'Under which tree did Buddha attain enlightenment?',
    options: ['Peepal Tree', 'Banyan Tree', 'Bodhi Tree', 'Neem Tree'],
    correctAnswer: 2,
    explanation: 'Buddha attained enlightenment under the Bodhi Tree (Ficus religiosa) in Bodh Gaya, Bihar.',
    difficulty: 'easy',
    category: 'Buddhism'
  },
  {
    id: '2',
    question: 'Which university was known as the first residential university in the world?',
    options: ['Vikramshila', 'Takshashila', 'Nalanda', 'Odantapuri'],
    correctAnswer: 2,
    explanation: 'Nalanda University, established in 427 CE, was the world\'s first residential university.',
    difficulty: 'medium',
    category: 'Education'
  },
  {
    id: '3',
    question: 'Who was the founder of the Mauryan Empire?',
    options: ['Ashoka', 'Chandragupta Maurya', 'Bindusara', 'Chanakya'],
    correctAnswer: 1,
    explanation: 'Chandragupta Maurya founded the Mauryan Empire in 321 BCE with guidance from Chanakya.',
    difficulty: 'medium',
    category: 'History'
  },
  {
    id: '4',
    question: 'Which art form is traditionally practiced by women in the Mithila region?',
    options: ['Warli Painting', 'Madhubani Painting', 'Pattachitra', 'Tanjore Painting'],
    correctAnswer: 1,
    explanation: 'Madhubani painting, also known as Mithila art, is traditionally practiced by women in the Mithila region.',
    difficulty: 'easy',
    category: 'Culture'
  },
  {
    id: '5',
    question: 'What is the most distinctive festival of Bihar?',
    options: ['Durga Puja', 'Chhath Puja', 'Diwali', 'Holi'],
    correctAnswer: 1,
    explanation: 'Chhath Puja, dedicated to the Sun God, is Bihar\'s most distinctive and important festival.',
    difficulty: 'easy',
    category: 'Culture'
  }
]

export function QuizSection() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [showResult, setShowResult] = useState(false)
  const [score, setScore] = useState(0)
  const [userAnswers, setUserAnswers] = useState<number[]>([])
  const [quizStarted, setQuizStarted] = useState(false)
  const [timeLeft, setTimeLeft] = useState(300) // 5 minutes

  const handleStartQuiz = () => {
    setQuizStarted(true)
    setCurrentQuestion(0)
    setScore(0)
    setUserAnswers([])
    setTimeLeft(300)
  }

  const handleAnswerSelect = (answerIndex: number) => {
    setSelectedAnswer(answerIndex)
  }

  const handleNextQuestion = () => {
    if (selectedAnswer !== null) {
      const newAnswers = [...userAnswers, selectedAnswer]
      setUserAnswers(newAnswers)
      
      if (selectedAnswer === quizQuestions[currentQuestion].correctAnswer) {
        setScore(score + 1)
      }

      if (currentQuestion < quizQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1)
        setSelectedAnswer(null)
      } else {
        setShowResult(true)
      }
    }
  }

  const handleRestartQuiz = () => {
    setQuizStarted(false)
    setCurrentQuestion(0)
    setSelectedAnswer(null)
    setShowResult(false)
    setScore(0)
    setUserAnswers([])
    setTimeLeft(300)
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getScoreMessage = () => {
    const percentage = (score / quizQuestions.length) * 100
    if (percentage >= 80) return "Excellent! You're a Bihar heritage expert!"
    if (percentage >= 60) return "Good job! You have solid knowledge about Bihar."
    if (percentage >= 40) return "Not bad! Keep exploring to learn more."
    return "Keep learning! Bihar has so much to discover."
  }

  if (!quizStarted) {
    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <Card className="border-0 shadow-xl">
              <CardHeader className="text-center pb-6">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center justify-center w-20 h-20 bg-purple-600 rounded-full mx-auto mb-6"
                >
                  <Trophy className="w-10 h-10 text-white" />
                </motion.div>
                <CardTitle className="text-3xl font-bold font-playfair mb-4">
                  Bihar Heritage Quiz
                </CardTitle>
                <p className="text-xl text-gray-600">
                  Test your knowledge about Bihar's rich history, culture, and heritage
                </p>
              </CardHeader>
              
              <CardContent className="px-8 pb-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">{quizQuestions.length}</div>
                    <div className="text-gray-600">Questions</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">5</div>
                    <div className="text-gray-600">Minutes</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">Mix</div>
                    <div className="text-gray-600">Difficulty</div>
                  </div>
                </div>
                
                <div className="space-y-4 mb-8">
                  <h3 className="font-semibold text-gray-900">Quiz Topics:</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Buddhism', 'History', 'Culture', 'Education', 'Personalities'].map((topic) => (
                      <span
                        key={topic}
                        className="px-3 py-1 bg-purple-100 text-purple-800 text-sm rounded-full"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
                
                <Button
                  variant="heritage"
                  size="lg"
                  onClick={handleStartQuiz}
                  className="w-full text-lg py-3"
                >
                  Start Quiz
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  if (showResult) {
    return (
      <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <Card className="border-0 shadow-xl">
              <CardContent className="p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="inline-flex items-center justify-center w-24 h-24 bg-heritage-600 rounded-full mx-auto mb-6"
                >
                  <Trophy className="w-12 h-12 text-white" />
                </motion.div>
                
                <h2 className="text-3xl font-bold font-playfair mb-4">Quiz Complete!</h2>
                <p className="text-xl text-gray-600 mb-8">{getScoreMessage()}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center p-6 bg-heritage-50 rounded-lg">
                    <div className="text-3xl font-bold text-heritage-600">{score}</div>
                    <div className="text-gray-600">Correct Answers</div>
                  </div>
                  <div className="text-center p-6 bg-heritage-50 rounded-lg">
                    <div className="text-3xl font-bold text-heritage-600">
                      {Math.round((score / quizQuestions.length) * 100)}%
                    </div>
                    <div className="text-gray-600">Score</div>
                  </div>
                  <div className="text-center p-6 bg-heritage-50 rounded-lg">
                    <div className="text-3xl font-bold text-heritage-600">
                      {quizQuestions.length - score}
                    </div>
                    <div className="text-gray-600">Incorrect</div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="heritage" onClick={handleRestartQuiz}>
                    Try Again
                  </Button>
                  <Button variant="outline">
                    View Explanations
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    )
  }

  const question = quizQuestions[currentQuestion]

  return (
    <section className="py-20 bg-gradient-to-br from-purple-50 to-indigo-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-0 shadow-xl">
          {/* Quiz Header */}
          <div className="bg-purple-600 text-white p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <span className="text-sm">
                  Question {currentQuestion + 1} of {quizQuestions.length}
                </span>
                <span className="px-3 py-1 bg-purple-700 rounded-full text-sm">
                  {question.category}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4" />
                <span className="font-mono">{formatTime(timeLeft)}</span>
              </div>
            </div>
            
            {/* Progress bar */}
            <div className="w-full bg-purple-700 rounded-full h-2">
              <div
                className="bg-white h-2 rounded-full transition-all duration-300"
                style={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>
          </div>

          <CardContent className="p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestion}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
              >
                <h3 className="text-2xl font-semibold text-gray-900 mb-8">
                  {question.question}
                </h3>
                
                <div className="space-y-4 mb-8">
                  {question.options.map((option, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswerSelect(index)}
                      className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 ${
                        selectedAnswer === index
                          ? 'border-purple-600 bg-purple-50'
                          : 'border-gray-200 hover:border-purple-300'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selectedAnswer === index ? 'border-purple-600 bg-purple-600' : 'border-gray-300'
                        }`}>
                          {selectedAnswer === index && (
                            <div className="w-3 h-3 bg-white rounded-full" />
                          )}
                        </div>
                        <span className="font-medium">{option}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center space-x-2">
                    {[...Array(question.difficulty === 'hard' ? 3 : question.difficulty === 'medium' ? 2 : 1)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-sm text-gray-500 capitalize">{question.difficulty}</span>
                  </div>
                  
                  <Button
                    variant="heritage"
                    onClick={handleNextQuestion}
                    disabled={selectedAnswer === null}
                  >
                    {currentQuestion === quizQuestions.length - 1 ? 'Finish Quiz' : 'Next Question'}
                  </Button>
                </div>
              </motion.div>
            </AnimatePresence>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}