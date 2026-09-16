# WorldTime SDK feature factory

from worldtime_sdk.feature.base_feature import WorldTimeBaseFeature
from worldtime_sdk.feature.ratelimit_feature import WorldTimeRatelimitFeature
from worldtime_sdk.feature.retry_feature import WorldTimeRetryFeature
from worldtime_sdk.feature.test_feature import WorldTimeTestFeature
from worldtime_sdk.feature.timeout_feature import WorldTimeTimeoutFeature


_FEATURES = {
    "base": lambda: WorldTimeBaseFeature(),
    "ratelimit": lambda: WorldTimeRatelimitFeature(),
    "retry": lambda: WorldTimeRetryFeature(),
    "test": lambda: WorldTimeTestFeature(),
    "timeout": lambda: WorldTimeTimeoutFeature(),
}


def _make_feature(name):
    factory = _FEATURES.get(name)
    if factory is not None:
        return factory()
    return _FEATURES["base"]()


# True when this SDK was generated with the named feature class - the
# constructor's tolerance for extend-carried features reads this (an
# active name with no generated class must not become a BaseFeature
# stray when an extend instance carries it).
def _has_feature(name):
    return name in _FEATURES
