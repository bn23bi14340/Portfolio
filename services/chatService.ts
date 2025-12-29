export const sendChatMessage = async (_message: string): Promise<string> => {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return "This feature is currently under development. Please come back later! ✨";
};
