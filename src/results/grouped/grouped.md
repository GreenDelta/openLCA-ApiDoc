# Grouped results

These methods return the results of the analysis groups of the calculated
product system. An analysis group is a set of processes of the system for which
the results are aggregated.

| Method                      | Parameters       | Returns                                                                                |
| --------------------------- | ---------------- | -------------------------------------------------------------------------------------- |
| `grouped-flow-results-of`   | `enviFlow`       | [`List[GroupValue]`](https://greendelta.github.io/olca-schema/classes/GroupValue.html) |
| `grouped-impact-results-of` | `impactCategory` | [`List[GroupValue]`](https://greendelta.github.io/olca-schema/classes/GroupValue.html) |
| `grouped-cost-results`      |                  | [`List[GroupValue]`](https://greendelta.github.io/olca-schema/classes/GroupValue.html) |

## Assignment to groups

The results are assigned to the groups along the supply chains, starting from
the reference process of the product system:

* A process that is part of an analysis group is always assigned to that group,
  also when it is used in the supply chain of another group or in a loop.
* A process that is not part of an analysis group is assigned to the group of
  the process that it supplies. If it supplies processes of different groups, its
  result is split between these groups accordingly.
* If the reference process is not part of an analysis group, it is assigned to an
  additional group with the name `Top`. If there is already an analysis group with
  that name, another name is used (`Base` or `Root`).

Thus, the results of all groups sum up to the total result of the product system.

## Returned groups

The methods return a value for each group with at least one process in the
calculated system, also when the value is `0`. Thus, the same groups are
returned for all intervention flows, impact categories, and costs of a result.
Groups that are defined in the product system but that have no process in the
calculated system are not returned: there is a difference between a group with a
result of `0` and a group for which nothing was calculated. The names of all
defined groups are available in the `analysisGroups` of the product system.

If no analysis groups are used in the product system, an empty list is returned.

## Intervention flows

The method `grouped-flow-results-of` returns the grouped results of an
intervention flow.

## Impact categories

The method `grouped-impact-results-of` returns the grouped results of an impact
category.

## Costs

The method `grouped-cost-results` returns the grouped results of the life cycle
costs.
