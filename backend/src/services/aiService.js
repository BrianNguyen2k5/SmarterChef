export const getReply = async (userMessage) => {
  // Gọi AI model thật ở đây, ví dụ OpenAI API
  // return await openai.chat(...);
  return "Đây là trả lời mẫu từ AI cho: " + userMessage;
};

export default {
    getReply
}