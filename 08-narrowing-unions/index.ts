function showId(id: Id) {
  if (typeof id === 'string') {
    return id.toUpperCase();
  }
  return id.toFixed(0);
}
