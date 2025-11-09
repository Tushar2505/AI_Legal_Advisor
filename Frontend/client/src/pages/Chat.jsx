import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Send, Loader2, Scale, User, Bot, FileDown, MapPin } from "lucide-react";
import { authService } from "@/lib/auth";
import html2pdf from "html2pdf.js";

export default function ChatPage() {
  const { toast } = useToast();
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showNearbyModal, setShowNearbyModal] = useState(false);
  const [nearbyResults, setNearbyResults] = useState([]);
  const [userLocation, setUserLocation] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(() => scrollToBottom(), [messages]);

  // ---------- PDF Download ----------
  const downloadReport = async (query) => {
    try {
      const lastAssistantMsg = [...messages].reverse().find((msg) => msg.role === "assistant");
      if (!lastAssistantMsg) {
        toast({
          title: "No Report Found",
          description: "Please ask a question and get a response first.",
          variant: "destructive",
        });
        return;
      }

      const htmlContent = `
        <div style="font-family: 'Segoe UI', Arial; color:#333; padding:40px; background:#f9faff;">
          <h1 style="text-align:center; color:#004aad;">⚖️ AI Legal Advisor Report</h1>
          <p style="text-align:center;">Generated on: ${new Date().toLocaleString()}</p>
          <hr style="margin:20px 0;"/>
          <h3>📝 Query</h3>
          <div style="background:#eef3ff; padding:10px 15px; border-radius:6px;">${query}</div>
          <h3 style="margin-top:20px;">💬 Response</h3>
          <div style="background:#fff; padding:15px; border:1px solid #ddd; border-radius:6px;">
            ${lastAssistantMsg.content}
          </div>
          <hr style="margin:30px 0; border:none; border-top:1px solid #ccc;" />
          <p style="text-align:center; font-size:12px; color:#777;">
            © ${new Date().getFullYear()} AI Legal Advisor | Informational Purposes Only
          </p>
        </div>`;

      const temp = document.createElement("div");
      temp.innerHTML = htmlContent;
      document.body.appendChild(temp);

      await html2pdf()
        .set({
          margin: 10,
          filename: `AI_Legal_Report_${Date.now()}.pdf`,
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4" },
        })
        .from(temp)
        .save();

      document.body.removeChild(temp);
      toast({ title: "✅ PDF Downloaded", description: "Your report has been saved." });
    } catch (error) {
      console.error("PDF error:", error);
      toast({ title: "Error", description: "Failed to generate PDF.", variant: "destructive" });
    }
  };

  // ---------- Send Query ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { id: Date.now().toString(), role: "user", content: input.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("http://127.0.0.1:5002/api/advice", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authService.getToken() || ""}`,
        },
        body: JSON.stringify({ query: userMsg.content }),
      });

      const data = await response.json();
      if (response.ok) {
        const formattedResponse = formatAIResponse(data, userMsg.content);
        setMessages((prev) => [
          ...prev,
          { id: (Date.now() + 1).toString(), role: "assistant", content: formattedResponse },
        ]);
      } else {
        toast({
          title: "Error",
          description: data.message || "Failed to get a valid response.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        title: "Connection Error",
        description: "Cannot connect to backend server.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // ---------- Format AI Response ----------
  const formatAIResponse = (data, query = "") => {
    if (!data) return "No response received from AI.";

    const formatMarkdown = (text) =>
      (text || "")
        .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
        .replace(/\*(.*?)\*/g, "<em>$1</em>")
        .replace(
          /\[(.*?)\]\((.*?)\)/g,
          '<a href="$2" target="_blank" class="text-blue-600 hover:underline">$1</a>'
        );

    const highlightText = (text) =>
      formatMarkdown(
        (text || "").replace(
          /\b(Section\s?\d+|IPC|CrPC|Act|FIR|Constitution|Code|Supreme Court|Police|Right[s]?|Law|Article\s?\d+)\b/gi,
          "<strong class='text-blue-700 font-semibold'>$1</strong>"
        )
      );

    const {
      category,
      law_reference,
      section,
      detailed_case_summary,
      solution_steps,
      reference_links,
      remedy_type,
      right_tag,
      authority_reference,
      confidence,
      disclaimer,
    } = data;

    return `
    <div class="font-sans text-sm leading-relaxed space-y-4">
      <div class="border-l-4 border-blue-600 pl-3 mb-3">
        <h2 class="font-bold text-lg text-blue-700">⚖️ AI LEGAL ADVISOR RESPONSE</h2>
      </div>

      <div class="bg-purple-50 border border-purple-200 rounded-lg p-3">
        <p class="font-semibold text-purple-700 mb-1">📝 Query</p>
        <p>${query}</p>
      </div>

      <div class="bg-gray-50 border border-gray-200 rounded-lg p-3">
        <p class="font-semibold text-gray-800 mb-1">🏛️ Legal Category</p>
        <p>${highlightText(category || "N/A")}</p>
        <p><strong>Law:</strong> ${highlightText(law_reference || "N/A")}</p>
        <p><strong>Section:</strong> ${highlightText(section || "-")}</p>
        <p><strong>Remedy:</strong> ${highlightText(remedy_type || "N/A")}</p>
        <p><strong>Citizen Right:</strong> ${highlightText(right_tag || "N/A")}</p>
        <p><strong>Authority:</strong> ${highlightText(authority_reference || "N/A")}</p>
        <p><strong>Confidence:</strong> ${(confidence * 100 || 0).toFixed(1)}%</p>
      </div>

      <div class="bg-orange-50 border border-orange-200 rounded-lg p-4">
        <p class="font-semibold text-orange-800 mb-2">💬 Case Summary</p>
        <div class="text-gray-800 leading-relaxed">${highlightText(
          detailed_case_summary || "No summary available."
        )}</div>
      </div>

      <div class="bg-green-50 border border-green-200 rounded-lg p-4">
        <p class="font-semibold text-green-800 mb-2">🪜 Step-by-Step Guidance</p>
        ${
          (() => {
  // If steps are not properly split, try to auto-detect and separate them
            let steps = [];
            if (Array.isArray(solution_steps) && solution_steps.length > 0) {
              steps = solution_steps.flatMap((s) =>
                s
                  .split(/(?=\b\d+\.\s+)/g) // split at "1. ", "2. ", "3. "
                  .map((x) => x.trim())
                  .filter(Boolean)
              );
            }

            return steps.length
              ? steps
                  .map(
                    (s, i) => `
                    <div class="rounded-lg bg-green-100/70 border border-green-300 p-4 mb-3 shadow-sm hover:bg-green-50 transition">
                      <div class="font-bold text-green-700 mb-2">Step ${i + 1}</div>
                      <div class="text-gray-800 leading-relaxed">
                        ${highlightText(s)}
                      </div>
                    </div>`
                  )
                  .join("")
              : "<p>No steps provided.</p>";
          })()
        }
      </div>

      ${
        reference_links?.length
          ? `<div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p class="font-semibold text-blue-800 mb-2">🔗 References</p>
              ${reference_links
                .map(
                  (link) =>
                    `<a href="${link}" target="_blank" class="text-blue-600 hover:underline block">${link}</a>`
                )
                .join("")}
            </div>`
          : ""
      }

      <div class="text-xs text-gray-600 mt-2 italic">${highlightText(
        disclaimer ||
          "⚠️ This information is educational and not a substitute for professional legal advice."
      )}</div>
    </div>`;
  };

  // ---------- Nearby Legal Help ----------
  const getNearbyLegalServices = async () => {
    try {
      if (!userLocation) {
        await new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              const loc = `${pos.coords.latitude},${pos.coords.longitude}`;
              setUserLocation(loc);
              resolve(loc);
            },
            () => reject("Location access denied")
          );
        });
      }

      const location = userLocation || "19.0760,72.8777"; // fallback to Mumbai
      const response = await fetch(
        `http://127.0.0.1:5002/api/nearby_legal_services?query=court&lat=${location.split(",")[0]}&lng=${location.split(",")[1]}`
      );
      const data = await response.json();

      setNearbyResults(data);
      setShowNearbyModal(true);
    } catch (error) {
      toast({
        title: "Error",
        description: "Unable to fetch nearby services.",
        variant: "destructive",
      });
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  // ---------- RETURN JSX ----------
  return (
    <main className="min-h-[calc(100vh-4rem)] flex flex-col bg-gray-50 text-gray-900">
      {/* HEADER */}
      <section className="border-b bg-white shadow-sm">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center gap-3 justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
              <Scale className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">AI Legal Advisor</h1>
              <p className="text-sm text-gray-500">Ask any legal question</p>
            </div>
          </div>
          <Button
            onClick={getNearbyLegalServices}
            className="bg-indigo-600 hover:bg-indigo-700 text-white flex items-center gap-2"
          >
            <MapPin className="w-4 h-4" /> Nearby Legal Help
          </Button>
        </div>
      </section>

      {/* CHAT MESSAGES */}
      <section className="flex-grow overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-8 space-y-6">
          {messages.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mx-auto mb-6">
                <Scale className="w-10 h-10 text-blue-600" />
              </div>
              <h2 className="text-2xl font-bold mb-2 text-gray-900">
                Welcome to AI Legal Advisor
              </h2>
              <p className="text-gray-600 max-w-md mx-auto mb-8">
                Ask me anything about Indian law, constitutional rights, or legal procedures to get started.
              </p>
            </div>
          ) : (
            <>
              {messages.map((msg, i) => (
                <div
                  key={msg.id}
                  className={`flex gap-4 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center mt-1">
                      <Bot className="w-5 h-5 text-blue-600" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] rounded-xl p-5 text-sm ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-gray-200 shadow-sm text-gray-900"
                    }`}
                  >
                    {msg.role === "assistant" ? (
                      <div>
                        <div
                          className="prose prose-sm max-w-none mb-3"
                          dangerouslySetInnerHTML={{ __html: msg.content }}
                        />
                        <Button
                          onClick={() => downloadReport(messages[i - 1]?.content)}
                          className="bg-green-600 hover:bg-green-700 text-white mt-2 flex items-center gap-2"
                        >
                          <FileDown className="w-4 h-4" /> Download PDF
                        </Button>
                      </div>
                    ) : (
                      <p>{msg.content}</p>
                    )}
                  </div>
                  {msg.role === "user" && (
                    <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center mt-1">
                      <User className="w-5 h-5 text-gray-700" />
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-4 justify-start">
                  <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center mt-1">
                    <Bot className="w-5 h-5 text-blue-600" />
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin text-blue-600" />
                    <span className="text-gray-600">Thinking...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>
      </section>

      {/* INPUT AREA */}
      <footer className="border-t bg-white sticky bottom-0">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <form onSubmit={handleSubmit} className="flex gap-2 items-center">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask a legal question..."
              className="flex-1 min-h-[50px] resize-none border-gray-300 bg-gray-50 text-gray-900"
              disabled={isLoading}
            />
            <Button
              type="submit"
              size="icon"
              disabled={!input.trim() || isLoading}
              className="h-[50px] w-[50px] bg-blue-600 hover:bg-blue-700 text-white rounded-full"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </Button>
          </form>
        </div>
      </footer>

      {/* NEARBY SERVICES MODAL */}
      {showNearbyModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-lg w-full p-6">
            <h2 className="text-xl font-bold text-blue-700 mb-4">🏛️ Nearby Legal Help</h2>
            <div className="max-h-80 overflow-y-auto space-y-3">
              {nearbyResults.map((place, i) => (
                <Card key={i} className="p-4 border border-gray-200 shadow-sm">
                  <h3 className="font-semibold text-gray-800">{place.name}</h3>
                  <p className="text-gray-600 text-sm mb-1">{place.address}</p>
                  <a
                    href={place.maps_link}
                    target="_blank"
                    className="text-blue-600 hover:underline text-sm"
                  >
                    View on Map
                  </a>
                </Card>
              ))}
            </div>
            <div className="text-right mt-4">
              <Button
                onClick={() => setShowNearbyModal(false)}
                className="bg-gray-600 hover:bg-gray-700 text-white"
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
