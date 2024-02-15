package internal

import (
	. "server/server/models"
)

func SortData(scores []Score) []Score {
	QuickSort(scores, 0, len(scores)-1)
	for i := range scores {
		scores[i].Rank = i + 1
	}
	return scores
}

func QuickSort(scores []Score, low, high int) {
	if low < high {
		pivot := Partition(scores, low, high)
		QuickSort(scores, low, pivot-1)
		QuickSort(scores, pivot+1, high)
	}
}

func Partition(scores []Score, low, high int) int {
	pivot := scores[high].Score
	i := low - 1
	for j := low; j < high; j++ {
		if scores[j].Score > pivot {
			i++
			scores[i], scores[j] = scores[j], scores[i]
		}
	}
	scores[i+1], scores[high] = scores[high], scores[i+1]
	return i + 1
}
