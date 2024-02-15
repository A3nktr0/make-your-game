package internal

import (
	"encoding/json"
	"io"
	"os"
	. "server/server/models"
)

func GetDataSet() ([]Score, error) {
	scores := []Score{}

	file, err := os.Open("data/scores.json")
	if err != nil {
		return scores, err
	}
	defer file.Close()

	data, err := io.ReadAll(file)
	if err != nil {
		return scores, err
	}

	marsh_err := json.Unmarshal(data, &scores)
	if marsh_err != nil {
		return scores, err
	}
	return scores, nil
}

func ReadInput(input []byte) Score {
	var score Score
	json.Unmarshal(input, &score)
	return score
}

func StoreData(score Score) error {
	scores, err := GetDataSet()
	if err != nil {
		return err
	}
	scores = append(scores, score)
	SortData(scores)
	data, err := json.MarshalIndent(scores, "", "    ")
	if err != nil {
		return err
	}
	err = os.WriteFile("data/scores.json", data, 0644)
	if err != nil {
		return err
	}
	return nil
}
