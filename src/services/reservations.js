// Demo only: nothing is sent. To go live, replace the body with a request to the
// restaurant's booking system and show "request received", never "confirmed",
// until the restaurant actually confirms.
export async function submitReservation(data) {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { demo: true, data };
}
