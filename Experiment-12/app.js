const $ = (id) => document.getElementById(id);
function send() {
  if (!$("msg").value.trim()) return;
  $("messages").textContent +=
    $("msg").value + "\nStart with your top task, then group the small ones.\n";
  $("msg").value = "";
  $("messages").scrollTop = $("messages").scrollHeight;
}
function clearChat() {
  $("messages").textContent = "";
}
function toggleChat() {
  $("chat").hidden = !$("chat").hidden;
}
