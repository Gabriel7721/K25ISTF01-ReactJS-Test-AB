import { useState } from "react";
import questions from "./questions.js";
import Question from "./Question";
import Result from "./Result";
import "./style.css";

export default function Index() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  function handleSelect(option) {
    // TODO: 2:
    // lưu đáp án đã chọn vào state
  }

  function handleNext() {
    // TODO: 3:
    // nếu chưa chọn đáp án thì không làm gì

    // TODO: 4:
    // nếu đáp án chọn đúng thì tăng score lên 1

    // TODO: 5:
    // nếu chưa hết câu hỏi thì sang câu tiếp theo
    // đồng thời reset selectedOption về null
    // ngược lại thì set finished = true
  }

  function handleRestart() {
    // TODO: 6:
    // đưa bài quiz về trạng thái ban đầu
  }

  const total = questions.length;
  const currentQuestion = questions[currentIndex] ?? null;

  return (
    <div className="app">
      <h1 className="title">Quiz App</h1>

      {!finished ? (
        <>
          <div className="progress">
            Câu {currentIndex + 1}/{total}
          </div>

          {currentQuestion && (
            <Question
              question={currentQuestion}
              selectedOption={selectedOption}
              onSelect={handleSelect}
            />
          )}

          <button
            className="btn next"
            onClick={handleNext}
            disabled={selectedOption == null}
          >
            {currentIndex + 1 === total ? "Finish" : "Next"}
          </button>
        </>
      ) : (
        <Result score={score} total={total} onRestart={handleRestart} />
      )}
    </div>
  );
}