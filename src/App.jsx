import { useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  let qa = {
    "about admissions for the session 2024-25?":
      "Admissions for the 2023-24 session will be through JEE (Main), NATA, and CUET, replacing UPSEE.",
    "what branches are offered for B.Tech admission?":
      "The following branches are offered for admission in the first year and lateral entry-                                                                              Computer Science and Engineering                                	1080                                                        CSE (Artificial Intelligence & Machine Learning)                	180                    Computer Science and Engineering (Data Science)                  	180                      Electrical and Computer Engineering                                	120                  Electronics and Communication Engineering                          	180                       Mechanical Engineering	                                                60                      Computer Science and Engineering (Working Professional)	                30                   Electronics and Communication Engineering (Working Professional)	30",
    "what branches are available for admission through lateral entry only?":
      "Computer Science, Information Technology, Computer Engineering, Electrical and Electronics Engineering",
    "what is the seat availability for the MCA program?":
      "The MCA program has 180 seats.",
    "fee structure for FW seat": "29000 for all department",
    "campus area": "20 acre",
    "average package": "6-7 LPA",
    "what are the M.Tech programs offered?":
      "M.Tech in Computer Science and Engineering  and  M.Tech in Electronics and Communication Engineering",
    "fee structure?":
      "The total academic fee for B.Tech 1st year, MCA 1st year, and B.Tech (Lateral Entry) for the 2024-25 session is ₹1,33,600. This includes ₹1,10,000 as tuition fee, ₹5,000 as a refundable academic and book bank security deposit, ₹1,500 for registration, ₹15,000 for career planning and development, ₹1,600 for book bank maintenance, and ₹500 for group personal accident and medical insurance. This fee is provisional and subject to revision by the Admission and Fee Regulatory Committee of Uttar Pradesh.",
    "university fee for the 2024-25 session?":
      "The university fee, which must be paid online directly to the university, includes ₹7,500 for the university examination fees and ₹365 for the e-resource consortium. The total university fee is ₹7,865, and these charges are subject to revision by the university or appellate authority.",
    "pre-enrollment charges for direct admission?":
      "For direct admission, candidates who have appeared for the entrance exam or counseling are required to pay ₹1,000 (General & OBC of UP / Other than UP categories) or ₹500 (SC/ST candidates from UP and female candidates of all categories). Those who have not appeared for the entrance exam or counseling need to pay ₹2,300 (General & OBC of UP / Other than UP categories) or ₹1,150 (SC/ST and female candidates).",
    "payment methods?":
      "The fee can be paid through Jodo Pay, by scanning the Jodo QR code, or via a bank draft in favor of 'ABES Engineering College' payable at Ghaziabad or Delhi. It’s important to mention the student’s name, admission number, and mobile number on the back of the draft. Payment through cheque or cash is not accepted. If someone deposits cash directly to the college's bank, they will incur a ₹10,000 penalty, and the amount will be refunded once the fee is paid through a demand draft.",
    "library timings on working days": "8:30 A.M. to 8:00 P.M.",
    "timing of college":"College is open 8am-5pm Monday-Saturday!","what is college timing":"College is open 8am-5pm Monday-Saturday!",
       "working days":"College is open 8am-5pm Monday-Saturday!",
       "when are you guys open":"College is open 8am-5pm Monday-Saturday!",
       "what are your hours":"College is open 8am-5pm Monday-Saturday!",
       "hours of operation":"College is open 8am-5pm Monday-Saturday!",
       "when is the college open":"College is open 8am-5pm Monday-Saturday!",
       "college timing":"College is open 8am-5pm Monday-Saturday!",
       "what about college timing":"College is open 8am-5pm Monday-Saturday!",
       "is college open on saturday":"College is open 8am-5pm Monday-Saturday!",
       "tell something about college timing":"College is open 8am-5pm Monday-Saturday!",
       "what is the college  hours":"College is open 8am-5pm Monday-Saturday!",
       "when should i come to college":"College is open 8am-5pm Monday-Saturday!",
       "when should i attend college":"College is open 8am-5pm Monday-Saturday!",
       "what is my college time":"College is open 8am-5pm Monday-Saturday!",
       "college timing":"College is open 8am-5pm Monday-Saturday!",
       "timing college":"College is open 8am-5pm Monday-Saturday!",
       "list of courses":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "list of courses offered":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "list of courses offered in":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "what are the courses offered in your college?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "courses?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "courses offered":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "courses offered in (your univrsity(UNI) name)":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "courses you offer":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "branches?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "courses available at UNI?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "branches available at your college?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "what are the courses in UNI?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "what are branches in UNI?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "what are courses in UNI?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "branches available in UNI?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "can you tell me the courses available in UNI?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "can you tell me the branches available in UNI?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "computer engineering?":"Our university offers Information Technology, computer Engineering, Mechanical engineering,Chemical engineering, Civil engineering and extc Engineering.",
       "Hi":"Hi there, how can I help?",
       "How are you?":"Hi there, how can I help?",
       "Is anyone there?":"Hi there, how can I help?",
       "Hello":"Hi there, how can I help?",
       "Good day":"Hi there, how can I help?",
       "What's up":"Hi there, how can I help?",
       "how are ya":"Hi there, how can I help?",
       "heyy":"Hi there, how can I help?",
       "whatsup":"Hi there, how can I help?",
       "??? ??? ??":"Hi there, how can I help?",
       "cya":"Sad to see you go :(",
       "see you":"Sad to see you go :(",
       "bye bye":"Sad to see you go :(",
       "See you later":"Sad to see you go :(",
       "Goodbye":"Sad to see you go :(",
       "I am Leaving":"Sad to see you go :(",
       "Bye":"Sad to see you go :(",
       "Have a Good day":"Sad to see you go :(",
       "talk to you later":"Sad to see you go :(",
       "ttyl":"Sad to see you go :(",
       "i got to go":"Sad to see you go :(",
       "gtg":"Sad to see you go :(",
       "more info":"You can contact at: NUMBER",
       "contact info":"You can contact at: 01207135112",
       "how to contact college":"You can contact at: 01207135112",
       "college telephone number":"You can contact at: 01207135112",
       "college number":"You can contact at: 01207135112",
       "What is your contact no":"You can contact at:01207135112",
       "Contact number?":"You can contact at: 01207135112",
       "how to call you":"You can contact at: 01207135112",
       "College phone no?":"You can contact at: 01207135112",
       "how can i contact you":"You can contact at: 01207135112",
       "Can i get your phone number":"You can contact at: 01207135112",
       "how can i call you":"You can contact at: 01207135112",
       "phone number":"You can contact at: 01207135112",
       "phone no":"You can contact at: 01207135112",
       "call":"You can contact at: 01207135112",
       "college location":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "where is the college located":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "college is located at":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "where is college":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "where is college located":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "address of college":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "how to reach college":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "college location":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "college address":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "wheres the college":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "how can I reach college":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "whats is the college address":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "what is the address of college":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "address":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
       "location":"19th KM Stone NH-09 Ghaziabad (UP) PIN - 201009",
        "fees":"For B.tech = 1,80,000 and for MBA = 1,90,000",
        "Course":"B.Tech , MBA and MCA",
  };

  async function generateAnswer() {
    setAnswer("loading...");
    if (qa[question] !== undefined) {
      setAnswer(qa[question]);
    } else {
      const response = await axios({
        url: "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=AIzaSyAJuKLcAv5OQEAY0D85zPJt921yVtLbnu0",
        method: "post",
        data: { contents: [{ parts: [{ text: question }] }] },
      });
      setAnswer(
        response["data"]["candidates"][0]["content"]["parts"][0]["text"]
      );
    }
    let inputText = document.getElementById("user-input");
    inputText.value = "";
  }

  return (
    <>
      <h2>Chatbot Assistant</h2>
      <div id="chat-container">
        <div id="chatbox"></div>
        <div>
          <input
            type="text"
            id="user-input"
            placeholder="Ask about courses, events, facilities..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button onClick={generateAnswer}>Send</button>
        </div>
        <pre>{answer}</pre>
      </div>
    </>
  );
}

export default App;
