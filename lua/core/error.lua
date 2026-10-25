-- WorldTime SDK error

local json = require("dkjson")

local WorldTimeError = {}
WorldTimeError.__index = WorldTimeError

-- Reachable for a debugger, absent from the table itself: the context holds
-- the live spec and options, and an error is what gets dumped or encoded.
local CONTEXT = setmetatable({}, { __mode = "k" })


function WorldTimeError.new(code, msg, ctx)
  local self = setmetatable({}, WorldTimeError)
  self.is_sdk_error = true
  self.sdk = "WorldTime"
  self.code = code or ""
  self.msg = msg or ""
  self.result = nil
  self.spec = nil
  self.status = -1
  CONTEXT[self] = ctx
  return self
end


function WorldTimeError:context()
  return CONTEXT[self]
end


function WorldTimeError:error()
  return self.msg
end


function WorldTimeError:not_found()
  return 404 == self.status
end


-- What make_error attached is already cleaned; the context is not part of
-- the record.
function WorldTimeError:to_table()
  return {
    sdk = self.sdk,
    code = self.code,
    msg = self.msg,
    status = self.status,
    result = self.result,
    spec = self.spec,
  }
end


function WorldTimeError:to_json()
  return json.encode(self:to_table())
end


function WorldTimeError:__tostring()
  return self.msg
end


function WorldTimeError.__tojson(self)
  return self:to_json()
end


return WorldTimeError
