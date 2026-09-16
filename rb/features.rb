# WorldTime SDK feature factory

require_relative 'feature/base_feature'
require_relative 'feature/ratelimit_feature'
require_relative 'feature/retry_feature'
require_relative 'feature/test_feature'
require_relative 'feature/timeout_feature'


module WorldTimeFeatures
  def self.make_feature(name)
    case name
    when "base"
      WorldTimeBaseFeature.new
    when "ratelimit"
      WorldTimeRatelimitFeature.new
    when "retry"
      WorldTimeRetryFeature.new
    when "test"
      WorldTimeTestFeature.new
    when "timeout"
      WorldTimeTimeoutFeature.new
    else
      WorldTimeBaseFeature.new
    end
  end
end
