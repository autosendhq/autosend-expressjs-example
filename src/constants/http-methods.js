// Single source of truth for HTTP method strings — used by the router, request
// dispatch, and every controller that builds a raw REST request, so a method
// name is never hand-typed (and possibly mistyped) more than once.
const HTTP_METHODS = Object.freeze({
  GET: "GET",
  POST: "POST",
  PATCH: "PATCH",
  PUT: "PUT",
  DELETE: "DELETE",
});

export default HTTP_METHODS;
