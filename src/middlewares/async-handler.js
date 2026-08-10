// Wraps a controller so a rejected promise is passed to next() and lands in the
// centralized error handler instead of hanging the request.
function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

export default asyncHandler;
