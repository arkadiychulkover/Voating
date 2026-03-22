namespace VotingSystem.API.Models
{
    public class Poll
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public List<Question> Questions { get; set; }
    }

    public class Question
    {
        public int Id { get; set; }
        public string Text { get; set; }
        public int PollId { get; set; }
        public Poll Poll { get; set; }
        public List<AnswerOption> Options { get; set; }
    }

    public class AnswerOption
    {
        public int Id { get; set; }
        public string Text { get; set; }
        public int QuestionId { get; set; }
        public Question Question { get; set; }
        public List<Vote> Votes { get; set; }
    }

    public class Vote
    {
        public int Id { get; set; }
        public int AnswerOptionId { get; set; }
        public AnswerOption AnswerOption { get; set; }
        public DateTime Timestamp { get; set; }
    }




}
