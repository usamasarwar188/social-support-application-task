export async function submitApplicationMock() {
  // Simulate network delay
  await new Promise((res) => setTimeout(res, 1000));
  // Simulate success
  return { success: true, message: "Application submitted (mock)" };
}
